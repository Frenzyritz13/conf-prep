# mobile/src/lib/

Infrastructure: talking to the server, storing data locally, configuring caching.

## Subfolders

| Folder | Purpose |
|---|---|
| [`api/`](./api/README.md) | Typed HTTP client and generated wire types. |
| [`db/`](./db/README.md) | Local SQLite replica and sync. |
| [`query/`](./query/README.md) | TanStack Query configuration and key factory. |

## Notes

The layering is one-directional: `query` uses `api`, `db` caches what `api` returns, and
features use all three. Nothing in `lib/` imports a feature.
