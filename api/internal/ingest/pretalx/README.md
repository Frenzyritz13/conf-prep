# api/internal/ingest/pretalx/

Tier-1 adapter for the pretalx platform. pretalx powers much of the Python and wider OSS conference world (EuroPython, DjangoCon and others) and exposes a REST API.

## Files

| File | Purpose |
|---|---|
| [`pretalx.go`](./pretalx.go) | Implements the [`Adapter`](../adapter.go) interface: maps pretalx's payload onto [`core`](../../core/README.md) types. |

## Notes

Verify the current endpoint shape before implementing. Instances are self-hosted, so the host varies per conference and the API version may too.

Map the platform's own session identifier into `Talk.ExternalID`. That is the natural key
used for idempotent upserts, and River's at-least-once delivery depends on it.
