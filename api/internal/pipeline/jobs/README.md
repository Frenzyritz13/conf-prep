# api/internal/pipeline/jobs/

River job payloads and workers — one file per pipeline stage.

## Files

| File | Stage |
|---|---|
| [`resolve.go`](./resolve.go) | `RESOLVING` — name → candidates |
| [`fetch.go`](./fetch.go) | `FETCHING` — run the adapter ladder |
| [`extract.go`](./extract.go) | `EXTRACTING` — Aho-Corasick + LLM residual |
| [`normalize.go`](./normalize.go) | `NORMALIZING` — alias collapse |
| [`generate.go`](./generate.go) | `GENERATING` — ideas + resources |

## Notes

**Every handler must be idempotent.** River delivers at-least-once, so assume each of these
can run twice on the same input. Writes use `ON CONFLICT` on natural keys from the source
platform — never generated UUIDs, which defeat the whole mechanism.

Payloads carry **IDs, not data**. A job argument struct should be a `ConferenceID` and
little else: the queue is not a place to store talk bodies, and a small payload is a cheap
retry.

There is **no job for the gate states**. `AWAITING_EVENT_CONFIRM` and `AWAITING_SELECTION`
are entered and then nothing runs until a user acts.

Each handler emits [`trace`](../../trace/README.md) records for the algorithms it invokes.
