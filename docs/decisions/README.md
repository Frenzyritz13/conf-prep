# docs/decisions/

Architecture Decision Records. One file per decision, numbered, never rewritten — if a
decision changes, add a new ADR that supersedes the old one and mark the old one
`superseded`.

This project made several deliberate choices that look arbitrary from the outside and
reversible from the inside. Without written rationale they get re-litigated every few
months.

## Files

| ADR | Decision | Status |
|---|---|---|
| [0001](./0001-expo-plus-go-split.md) | Expo client, Go backend — and what Go costs us on the LLM layer | accepted |
| [0002](./0002-river-over-redis-queue.md) | River over a Redis queue, for the transactional outbox property | accepted |
| [0003](./0003-core-types-package.md) | All domain types in `internal/core` to keep the import graph a DAG | accepted |
| [0004](./0004-concept-traces.md) | Concept traces are persisted product data, not logs | accepted |
| [0005](./0005-adapter-ladder.md) | Ingestion is a cheapest-rung-first adapter ladder | accepted |

## Format

Context → Decision → Consequences. Record the option you **rejected** and why; that is the
part future readers actually need.
