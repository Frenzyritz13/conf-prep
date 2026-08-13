# api/internal/store/

Postgres access. Queries are written as SQL and compiled into typed Go by sqlc.

## Files

| File | Purpose |
|---|---|
| [`db.go`](./db.go) | pgx pool and `InTx`. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`migrations/`](./migrations/README.md) | goose migrations — the schema. |
| [`queries/`](./queries/README.md) | Hand-written SQL, sqlc's input. |
| [`gen/`](./gen/README.md) | sqlc output. **Generated. Do not edit.** |

## Notes

**sqlc, not an ORM.** The interesting queries here are the talk↔entity↔speaker joins, the
co-occurrence self-join, and keyset pagination. Those are worth writing by hand and reading
as SQL; an ORM would obscure exactly the parts that need care.

**`InTx` is load-bearing.** Pipeline state changes and their River enqueues both go through
it so they commit atomically. See [ADR 0002](../../../docs/decisions/0002-river-over-redis-queue.md).

**Nothing outside this package imports `gen/`.** Generated code is an implementation detail;
leaking it makes the query layer impossible to change.

Reads use **keyset pagination** (`WHERE (starts_at, id) > ($1, $2)`), never `OFFSET`. Stable
ordering matters more than the performance difference at these row counts.
