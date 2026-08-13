# api/internal/ingest/frab/

Tier-1 adapter for the frab platform. frab and pentabarf publish an XML schedule. Used by FOSDEM, CCC and others in that lineage.

## Files

| File | Purpose |
|---|---|
| [`frab.go`](./frab.go) | Implements the [`Adapter`](../adapter.go) interface: maps frab's payload onto [`core`](../../core/README.md) types. |

## Notes

XML, not JSON — this is the one adapter that does not decode with encoding/json.

Map the platform's own session identifier into `Talk.ExternalID`. That is the natural key
used for idempotent upserts, and River's at-least-once delivery depends on it.
