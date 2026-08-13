# api/cmd/worker/

The River worker binary — drives the ingestion pipeline.

## Files

| File | Purpose |
|---|---|
| [`main.go`](./main.go) | Registers job workers from [`internal/pipeline/jobs`](../../internal/pipeline/jobs/README.md) and starts the River client. |

## Notes

Scales on **queue depth** and must **never auto-stop**: a suspended worker is a stalled
pipeline, and the pipeline has states that park waiting on a user.

River delivers at-least-once, so every registered handler must be idempotent.
