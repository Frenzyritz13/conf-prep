# api/internal/store/queries/

Hand-written SQL. sqlc compiles these into typed Go in [`../gen/`](../gen/README.md).

*(Empty — queries are added alongside the features that need them.)*

## Notes

Each file groups queries for one domain (`talks.sql`, `entities.sql`, `traces.sql`). Name
queries after what they answer, and annotate with sqlc's `:one` / `:many` / `:exec` /
`:batchexec`.

Writes on ingested data need `ON CONFLICT` on the **source platform's natural key**. River's
at-least-once delivery means every insert here may run twice.

Reads that paginate use keyset comparison on `(starts_at, id)`, not `OFFSET`.

After editing anything here, run `make gen`. CI fails if `gen/` is stale.
