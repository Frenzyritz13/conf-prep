# api/internal/ingest/sched/

Tier-1 adapter for the sched platform. Sched.com hosts many events including CNCF/KubeCon.

## Files

| File | Purpose |
|---|---|
| [`sched.go`](./sched.go) | Implements the [`Adapter`](../adapter.go) interface: maps sched's payload onto [`core`](../../core/README.md) types. |

## Notes

The official API needs a key. Scraping the rendered schedule may be the practical path; check per-event before assuming API access.

Map the platform's own session identifier into `Talk.ExternalID`. That is the natural key
used for idempotent upserts, and River's at-least-once delivery depends on it.
