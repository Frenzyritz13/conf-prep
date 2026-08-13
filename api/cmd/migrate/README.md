# api/cmd/migrate/

Applies schema migrations.

## Files

| File | Purpose |
|---|---|
| [`main.go`](./main.go) | Runs goose migrations from [`internal/store/migrations`](../../internal/store/migrations/README.md), then River's own schema. |

## Notes

**Two migration sets, one command.** The application schema is ours; River owns its queue
tables and ships its own migrations. Running only one leaves a half-usable database.

Invoked via `make migrate`.
