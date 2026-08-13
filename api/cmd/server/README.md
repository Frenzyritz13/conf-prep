# api/cmd/server/

The HTTP API binary.

## Files

| File | Purpose |
|---|---|
| [`main.go`](./main.go) | Loads config, builds the chi router, serves. |

## Notes

Scales on **request rate**. Safe to suspend when idle. Handlers must never do pipeline work
inline — they open a transaction, enqueue a River job, and return `202`. Anything
long-running belongs in [`cmd/worker`](../worker/README.md).
