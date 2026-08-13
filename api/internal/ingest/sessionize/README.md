# api/internal/ingest/sessionize/

Tier-1 adapter for the sessionize platform. Sessionize hosts a large share of developer conferences and exposes a public JSON view of sessions, speakers and categories.

## Files

| File | Purpose |
|---|---|
| [`sessionize.go`](./sessionize.go) | Implements the [`Adapter`](../adapter.go) interface: maps sessionize's payload onto [`core`](../../core/README.md) types. |

## Notes

Verify the current endpoint shape before implementing — the API is public but its response schema was not confirmed during design.

Map the platform's own session identifier into `Talk.ExternalID`. That is the natural key
used for idempotent upserts, and River's at-least-once delivery depends on it.
