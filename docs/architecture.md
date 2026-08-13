# conf-prep architecture

Given a conference URL or name, resolve the event, extract its talks and speakers, derive
a selectable set of technologies, and generate project ideas plus verified prep resources.
The audience is **conference attendees preparing to learn**.

## The shape of it

A checkpointed pipeline with two human-in-the-loop gates, not a request/response app:

```
resolve(url | name) → candidate confs → [GATE 1: user confirms which event]
  → fetch → parse → talks + speakers
  → extract tech entities → normalize → [GATE 2: user selects]
  → generate ideas + discover resources
```

Everything left of Gate 2 is cacheable and shared across users. Everything right of it is
per-user. That split drives most of the design.

## System view

```
┌─────────────────────────────────────────────────────────────────────┐
│  EXPO CLIENT  (iOS / Android)                                       │
│   INGEST              SELECT                  PREP                  │
│  ┌───────────┐      ┌──────────────┐      ┌─────────────────┐       │
│  │ share-    │      │ faceted      │      │ ideas           │       │
│  │ intent    │      │ selector     │      │ resources       │       │
│  │ name srch │      │ (virtualized)│      │ conflict grid   │       │
│  └───────────┘      └──────────────┘      └─────────────────┘       │
│   AASA/deep-link     FlashList windowing    interval overlap        │
│   debounced input    useDeferredValue                               │
│                      Set<entityID> ∩ talks                          │
│  ┌───────────────────────────┴──────────────────────────────┐       │
│  │  TanStack Query   — stale-while-revalidate, optimistic    │      │
│  │  expo-sqlite(WAL) — local replica, last-write-wins        │      │
│  └────────────────────────────┬─────────────────────────────┘       │
└───────────────────────────────┼──────────────────────────────────────┘
                                │  HTTPS · JWT (JWKS, cached + rotation)
                                │  Idempotency-Key on all mutations
┌───────────────────────────────┼──────────────────────────────────────┐
│  GO API  (chi + middleware)   ▼                                      │
│  ┌── READ PATH ─────────────────┐  ┌── WRITE PATH ────────────────┐  │
│  │ keyset pagination            │  │ pgx.Tx {                     │  │
│  │  WHERE (starts_at,id) > ($,$)│  │   upsert selection           │  │
│  │ GIN inverted index           │  │   river.Insert(job) ← outbox │  │
│  │ sqlc-generated typed queries │  │ } single commit              │  │
│  └──────────────────────────────┘  └──────────────────────────────┘  │
│                     CQRS-lite: write shape ≠ read shape              │
└──────────────────────────────────┬───────────────────────────────────┘
┌──────────────────────────────────▼───────────────────────────────────┐
│  RIVER WORKERS  (same binary, separate deployment)                   │
│  claim via SELECT … FOR UPDATE SKIP LOCKED                           │
│  at-least-once delivery  ⇒  every handler idempotent                 │
└──────────────────────────────────┬───────────────────────────────────┘
        ┌──────────────────────────┼──────────────────────────┐
        ▼                          ▼                          ▼
   POSTGRES                   ANTHROPIC API              EXTERNAL
   pgx + sqlc                 tool-use forced            Exa/Brave (search)
   pg_trgm (GIN)              prompt cache prefix        Firecrawl (Tier 3)
   pgvector (HNSW)            batched map step           conf platform APIs
   River queue tables
```

## The pipeline is a persisted FSM

Two gates park indefinitely with no worker running. Defined in
[api/internal/core/state.go](../api/internal/core/state.go).

```
                    ┌──────────────┐
   POST /ingest     │  RESOLVING   │  search API → candidates
                    └──────┬───────┘
              ╔════════════▼═══════════╗
   GATE 1 ═══>║ AWAITING_EVENT_CONFIRM ║  ← state parked, survives restart
              ╚════════════┬═══════════╝
                    ┌──────▼───────┐
                    │   FETCHING   │  adapter chain, fan-out/fan-in
                    └──────┬───────┘
                    ┌──────▼───────┐
                    │  EXTRACTING  │  Aho-Corasick → LLM residual
                    └──────┬───────┘
                    ┌──────▼───────┐
                    │ NORMALIZING  │  trgm + vector → union-find
                    └──────┬───────┘
              ╔════════════▼═══════════╗
   GATE 2 ═══>║  AWAITING_SELECTION    ║  ← push notification fires here
              ╚════════════┬═══════════╝
                    ┌──────▼───────┐
                    │  GENERATING  │  ideas + resource validation
                    └──────┬───────┘
                    ┌──────▼───────┐
                    │    READY     │
                    └──────────────┘
   any state ──on terminal error──> FAILED (retry_count, last_error)
```

Two invariants:

- **Idempotency.** River delivers at-least-once, so every handler must be safe to run
  twice. Writes use `ON CONFLICT` on natural keys from the source platform, never
  generated UUIDs.
- **Transactional outbox, free.** River stores jobs in our Postgres, so `river.Insert(tx,
  job)` joins the same `pgx.Tx` as the state transition. No dual-write problem. This is
  the main reason River was chosen over a Redis-backed queue — see
  [decisions/0002](decisions/0002-river-over-redis-queue.md).

## Ingestion: adapter ladder, cheapest rung first

A surprising share of dev conferences run on platforms with public structured data. See
[decisions/0005](decisions/0005-adapter-ladder.md).

| Tier | Method | Cost | Reliability |
|---|---|---|---|
| 1 | Platform API (Sessionize, pretalx, frab, Sched) | ~free | Very high, structured |
| 2 | `fetch` + goquery/readability → LLM extract | cheap | Good on static HTML |
| 3 | Headless render (Firecrawl/Browserbase) → LLM | expensive | Handles SPAs |

Per-talk detail pages use the canonical Go fan-out/fan-in:

```
[]TalkStub (≈340)
      │  errgroup.WithContext  ← structured concurrency: first error cancels siblings
      │  semaphore.Weighted(8)    bounded parallelism
      ├────────┬────────┬────────┬────────┐
      ▼        ▼        ▼        ▼        ▼
    fetch    fetch    fetch    fetch    fetch      goroutine each
      │   per-host x/time/rate  ← token bucket (politeness)
      │   temoto/robotstxt      ← crawl-delay honored
      │   sony/gobreaker        ← circuit breaker per host
      │   backoff + full jitter ← avoids retry thundering herd
      └────────┴────────┴───┬────┴────────┘
                  chan Result (buffered ⇒ backpressure)
                            ▼  fan-in collector
```

**Cache key is content-addressed.** Canonicalize the URL (resolve redirects, strip UTM,
lowercase host, sort query keys), then key on `sha256(canonical_url) + sha256(body)`. Same
idea as a git object store: identical content cannot occupy two cache entries.

## Entity normalization

Two passes, because most mentions are of things we already know.

```
340 talks (title + abstract)
   │
   ├── PASS 1 ── Aho-Corasick over ~500 known aliases
   │             trie + failure links, built once at startup
   │             O(n + m + z) — one scan finds ALL matches
   │             ⇒ high-confidence hits at ZERO LLM cost
   │             position-weighted: title hit > abstract hit
   │
   └── PASS 2 ── residual text → LLM, batched 25 talks/call   ← MAP
                 JSON Schema reflected from Go struct
                 taxonomy + instructions in prompt-cache prefix
                       ▼  raw unknown mentions
            ┌──────────┴──────────┐
            ▼                     ▼
     pg_trgm similarity     pgvector cosine
     GIN index              HNSW index (ANN)
     typos/casing           "k8s" ≈ "Kubernetes"
            └──────────┬──────────┘
                       ▼  candidate equivalence pairs
         ┌─────────────────────────────┐
         │  UNION-FIND (disjoint set)  │  path compression + union by rank
         │  React ~ ReactJS ~ react.js │  ⇒ transitive closure, one pass
         └─────────────┬───────────────┘
                       ▼  canonical entity IDs  ← REDUCE
                          + evidence_span per link
```

Union-find is the right structure because alias equivalence is transitive and pairs
arrive in arbitrary order. Repeated `UPDATE … SET canonical_id` is both slower and subtly
wrong when merge order varies.

**Speaker dedup** is record linkage:

```
naive pairwise = O(n²).  Instead:
  BLOCKING KEY: double-metaphone(surname)   ← Postgres fuzzystrmatch
    ⇒ compare only within blocks, O(n·b)
  within block: Jaro-Winkler on full name   ← weights matching prefixes, better
                + company as tiebreak         than raw edit distance for short names
```

## The graph layer

The data is a bipartite graph — talks↔entities and talks↔speakers:

```
        SPEAKERS              TALKS               ENTITIES
          (s₁)────────────────(t₁)────────────────(e₁) Kubernetes
          (s₂)──────┬─────────(t₂)──────┬─────────(e₂) eBPF
          (s₃)──────┘         (t₃)──────┴─────────(e₃) OpenTelemetry

  project talks↔entities onto entities ⇒ CO-OCCURRENCE GRAPH
      e₁ ──12── e₂   (12 talks mention both)
```

That projection gives selector ordering (degree centrality — which entities are central to
*this* conference, not merely frequent) and "also consider" suggestions.

**Conflict detection is weighted interval scheduling:**

```
   09:00      10:00      11:00      12:00
     ├───A────┤
          ├─────B─────┤
                 ├──C──┤
                      ├────D────┤

  overlap detection: sort by start + min-heap on end → SWEEP LINE, O(n log n)
  best attendable subset:
     sort by end, p(i) = last talk compatible with i
     opt(i) = max( wᵢ + opt(p(i)),  opt(i−1) )
```

Unweighted greedy (earliest-finish-first) is provably optimal for max *count*. Weighted
needs the DP. Ship greedy first.

## Generation

```
selected: {e₁ … e_k} + constraints (time budget, difficulty)
   │
   ├─ IDEAS ─── LLM, forced tool-use, structured output
   │            framed as SET COVER: few projects covering many selected entities.
   │            NP-hard ⇒ greedy (1 + ln n) approximation is ample for ranking ~5.
   │
   └─ RESOURCES ── NEVER LLM-authored URLs
        ├─ curated per-entity (docs, repo, awesome-list)
        ├─ Exa/Brave search results
        └─ speaker's prior talks (search by speaker name)
                  ▼  concurrent HEAD validation, errgroup + semaphore(16)
                     only 2xx survive → LLM ranks + annotates
```

Hallucinated links are the fastest way to lose trust, so the model never authors a URL.

## Concept traces (the x-ray toggle)

Every stage emits a `ConceptTrace` recording what actually ran, with measurements. This is
a product feature for an engineering audience, not debug logging — see
[decisions/0004](decisions/0004-concept-traces.md). Emitted from inside the algorithm so a
trace cannot claim something the code did not do. Client-side techniques are declared
statically in
[mobile/src/features/xray/clientConcepts.ts](../mobile/src/features/xray/clientConcepts.ts)
and render through the same panel.

## Concept → implementation

| Concept | Where | Implementation |
|---|---|---|
| Chain of responsibility | Adapter ladder | [ingest/chain.go](../api/internal/ingest/chain.go) |
| Structured concurrency | Talk-page fan-out | `errgroup.WithContext` |
| Bounded parallelism | Same | `semaphore.Weighted` |
| Backpressure | Fan-in | Buffered channel |
| Cooperative cancellation | Everywhere | `context.Context` |
| Token bucket | Crawl politeness | `x/time/rate`, per host |
| Circuit breaker | Flaky hosts | `sony/gobreaker` |
| Content-addressed cache | Re-scrape avoidance | `sha256(url)+sha256(body)` |
| Persisted FSM | Pipeline with gates | [core/state.go](../api/internal/core/state.go) |
| Transactional outbox | State + enqueue atomicity | `river.Insert` in `pgx.Tx` |
| Work claiming | Queue | `FOR UPDATE SKIP LOCKED` |
| At-least-once ⇒ idempotence | Handlers | `ON CONFLICT` on natural keys |
| Aho–Corasick | Known-entity matching | [extract/automaton.go](../api/internal/extract/automaton.go) |
| Trigram similarity | Fuzzy lexical match | `pg_trgm` + GIN |
| ANN / cosine similarity | Semantic match | `pgvector` + HNSW |
| Union-find | Alias transitive closure | [normalize/unionfind](../api/internal/normalize/unionfind/unionfind.go) |
| Record linkage + blocking | Speaker dedup | [people](../api/internal/people/people.go) |
| Bipartite graph projection | Entity co-occurrence | SQL self-join on `talk_entities` |
| Degree centrality | Selector default sort | precomputed column |
| Sweep line | Conflict detection | [schedule](../api/internal/schedule/schedule.go) · [client](../mobile/src/features/schedule/overlaps.ts) |
| Weighted interval scheduling | Best attendable set | DP over end-sorted talks |
| Greedy set cover | Idea ranking | [generate](../api/internal/generate/generate.go) |
| Map-reduce | Batched extraction | batch → merge via union-find |
| Keyset pagination | Talk list | `WHERE (starts_at, id) > ($1, $2)` |
| JWKS verification | Auth | [auth](../api/internal/auth/auth.go) |
| Stale-while-revalidate | Client cache | [lib/query/client.ts](../mobile/src/lib/query/client.ts) |
| Offline-first + LWW | Venue use | [lib/db](../mobile/src/lib/db/schema.ts) |
| Windowing | 340-talk list | FlashList |
| Debounce / deferred value | Filters | [useDebounce](../mobile/src/hooks/useDebounce.ts) |

## Deliberately deferred

- **pgvector/HNSW** — add when real semantic misses appear that trigrams do not catch; it
  is a whole embedding pipeline for a maybe.
- **PageRank** — indistinguishable from degree centrality at ~200 entities.
- **Weighted-interval DP** — ship greedy earliest-finish first.
- **Community detection (Louvain)** for auto-grouping themes.
- **Self-hosted `chromedp`** — outsource Tier 3 rendering until the cost math turns.

Two that look fancy but are load-bearing: **Aho-Corasick**, because it keeps the LLM bill
proportional to novelty rather than talk count, and **union-find**, because botched alias
merging produces a visibly broken selector.

## Cost intuition

Extraction is not the cost driver — a 340-talk conference is ~70–100k tokens of abstracts,
a handful of batched Haiku calls. The real costs are **headless browser minutes** and
**search API calls**, which is another argument for the adapter ladder: Tier 1 hits skip
both. Conference-level caching keyed on content hash means the first scrape pays and
everyone after is free.
