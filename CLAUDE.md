# conf-prep — working conventions

Read this before changing anything in the repo.

## What this project is

Given a conference URL or name, conf-prep resolves the event, extracts its talks and
speakers, derives a selectable set of products/frameworks/concepts, and generates project
ideas plus verified prep resources. The audience is **conference attendees preparing to
learn**, not speakers preparing material.

Architecture lives in [docs/architecture.md](docs/architecture.md). Decisions and their
rationale live in [docs/decisions/](docs/decisions/).

## ⚑ Rule: all work lands via pull request

**Never commit directly to `main`.** Every change — including scaffolding, docs and one-line
fixes — goes on a branch and lands through a pull request.

```bash
git switch -c <type>/<short-description>   # feat/ fix/ chore/ docs/ refactor/
# ... work, commit ...
git push -u origin HEAD
gh pr create --fill                        # then let CI run before merging
```

The PR body should say what changed, why, and what was **verified** rather than assumed —
which commands were run and what they returned. Note anything deliberately left out.

Rationale: CI only gates merges if there is a merge to gate. Pushing to `main` directly means
`make lint`, the codegen-freshness jobs and the markdown link checker report *after* the fact,
on a branch nobody reviews. A PR also gives each change a durable description, which matters
here because most of the design intent is in prose rather than tests.

If you find yourself already committed on `main`, do not force-push to fix it without asking —
that rewrites published history. Ask first.

## ⚑ Rule: every folder has a README, and it stays current

Every directory in this repo contains a `README.md` that documents what lives there.

**When you add, remove, rename, or materially change a file, update that folder's
`README.md` in the same commit.** This is not optional and not a follow-up task.

A folder README must contain:

1. **Purpose** — one paragraph on what this folder owns and, where useful, what it
   deliberately does *not* own.
2. **Files** — a table of every file in the folder, each name a **relative markdown link**
   to the file, with a one-line description.
3. **Subfolders** — links to child folder READMEs, if any.
4. **Notes** — the non-obvious constraints that apply here (import rules, invariants,
   generated-code warnings).

Link style inside a README is relative to that README:

```markdown
| [`chain.go`](./chain.go) | Adapter dispatch order and fallthrough. |
| [`sessionize/`](./sessionize/README.md) | Sessionize API adapter. |
```

Cross-folder links walk up: `[core.Talk](../core/conference.go)`.

Rationale: the folder boundaries in this repo carry real design intent (see the import
rules below). A README per folder is where that intent is written down at the point of
use, instead of drifting out of a single top-level document.

## Import rules (Go)

These exist to keep the dependency graph a DAG. Breaking them causes import cycles that
are painful to unwind later.

- **`internal/core` depends on nothing** in this repo. It holds domain types only. Every
  other package may import it.
- **Types live in `core`, algorithms live in their domain package.** `core/entity.go` has
  `Entity`; `normalize/unionfind/` has the merge algorithm.
- **Domain packages do not import each other.** Composition happens in
  `internal/pipeline` and `internal/httpapi`.
- **`internal/trace` may be imported by anything** — concept traces are cross-cutting by
  design. It imports only `core`.
- **Never import `internal/store/gen` or `internal/httpapi/gen` outside their parent
  package.** Generated code is an implementation detail.

## Generated code

`api/internal/store/gen/`, `api/internal/httpapi/gen/`, and
`mobile/src/lib/api/schema.d.ts` are generated and **committed**. Never hand-edit them.
Regenerate with `make gen`. CI fails if they are stale.

[contracts/openapi.yaml](contracts/openapi.yaml) is the single source of truth for the
HTTP boundary. Change the spec first, then regenerate both sides.

## Pipeline invariants

The scrape pipeline is a **Postgres-persisted finite state machine** with two gates that
wait on a human (`AWAITING_EVENT_CONFIRM`, `AWAITING_SELECTION`). It cannot be modelled as
a job that runs to completion.

- River delivers **at-least-once**, so every job handler must be **idempotent**. Writes use
  `ON CONFLICT` on natural keys from the source platform, never generated UUIDs.
- Enqueue a job in the **same `pgx.Tx`** as the state transition it follows from. That is
  what makes the outbox pattern free; do not split them.
- Every pipeline stage **emits a `ConceptTrace`** (see [internal/trace](api/internal/trace/README.md)).
  This powers the in-app x-ray toggle and is a product feature, not debug logging. Emit
  from inside the algorithm so traces cannot drift from what actually ran.

## Client rules (Expo)

- **`mobile/app/` holds routes only.** A route file wires params to a feature component and
  contains no business logic. Logic goes in `mobile/src/features/`.
- Features are organised **by domain, mirroring the Go packages** — not by layer.
- The local `expo-sqlite` database is a **replica**, not a source of truth. Reconciliation
  is last-write-wins on `updated_at`.

## Commands

Run `make help`. Common: `make api`, `make worker`, `make mobile`, `make gen`,
`make migrate`, `make lint`, `make test`.
