# api/internal/store/migrations/

goose migrations. Forward-only; add a new file rather than editing an applied one.

## Files

| File | Purpose |
|---|---|
| [`00001_init.sql`](./00001_init.sql) | Extensions and initial tables. |

## Notes

**Extensions come first and are not optional.** `pg_trgm` powers fuzzy alias matching in
[`normalize`](../../normalize/README.md); `fuzzystrmatch` provides the double-metaphone used
for speaker blocking in [`people`](../../people/README.md). Without them those packages have
no matching strategy at all.

`pgvector` is **not** enabled yet — deliberately deferred until trigrams prove insufficient.

**These are not the only migrations.** River owns its queue tables and ships its own set.
[`cmd/migrate`](../../../cmd/migrate/README.md) runs both; running one alone leaves a
half-usable database.

sqlc reads this directory as its schema source, so a migration that does not parse breaks
codegen, not just deployment.
