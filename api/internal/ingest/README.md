# api/internal/ingest/

Turns a conference URL into talks and speakers, using the cheapest method that works.

Dispatch is **chain of responsibility** over an `Adapter` interface: ask each rung whether
it recognises the URL, use the first that says yes. Falling through is normal, not an error.

| Tier | Rung | Cost | Reliability |
|---|---|---|---|
| 1 | Platform APIs — [`sessionize/`](./sessionize/README.md), [`pretalx/`](./pretalx/README.md), [`frab/`](./frab/README.md), [`sched/`](./sched/README.md) | ~free | Very high, structured |
| 2 | [`generic/`](./generic/README.md) — fetch + readability → LLM | cheap | Good on static HTML |
| 3 | [`render/`](./render/README.md) — hosted headless browser → LLM | expensive | Handles SPAs |

## Files

| File | Purpose |
|---|---|
| [`adapter.go`](./adapter.go) | The `Adapter` interface every rung implements. |
| [`chain.go`](./chain.go) | Registry, dispatch order, and the per-talk fan-out. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`sessionize/`](./sessionize/README.md) | Sessionize API adapter. |
| [`pretalx/`](./pretalx/README.md) | pretalx API adapter. |
| [`frab/`](./frab/README.md) | frab/pentabarf XML adapter. |
| [`sched/`](./sched/README.md) | Sched.com adapter. |
| [`generic/`](./generic/README.md) | Tier-2 HTML fallback. |
| [`render/`](./render/README.md) | Tier-3 hosted-browser fallback. |
| [`fetch/`](./fetch/README.md) | The polite, resilient HTTP client all rungs share. |

## Notes

**The ladder is a cost decision as much as a reliability one.** Tier 1 hits skip both cost
drivers — browser minutes and LLM tokens. See
[ADR 0005](../../../docs/decisions/0005-adapter-ladder.md).

**Per-talk detail pages fan out** with `errgroup.WithContext` plus a `semaphore.Weighted`,
collecting into a buffered channel so a slow collector applies backpressure. First error
cancels the context for every sibling goroutine.

**Cache keys are content-addressed**: canonicalize the URL (resolve redirects, strip UTM
params, lowercase host, sort query keys), then key on `sha256(url) + sha256(body)`. Identical
content cannot occupy two cache entries.

Adapters are **stateless** and shared across requests via `sync.Once`. Keep them that way.
