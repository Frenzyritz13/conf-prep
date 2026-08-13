# api/cmd/

Binary entrypoints. Each `main` package does one thing: load config, wire dependencies,
run. No business logic — that lives in [`internal/`](../internal/README.md).

## Subfolders

| Folder | Binary | Purpose |
|---|---|---|
| [`server/`](./server/README.md) | `server` | HTTP API |
| [`worker/`](./worker/README.md) | `worker` | River job workers |
| [`migrate/`](./migrate/README.md) | `migrate` | Schema migrations |

## Notes

`server` and `worker` share all of `internal/` but **deploy separately** — see
[deploy/](../../deploy/README.md) for why.
