# deploy/

Container and Fly.io configuration. Two deployables from one Go module.

## Files

| File | Purpose |
|---|---|
| [`Dockerfile.api`](./Dockerfile.api) | Static `cmd/server` binary on Alpine, non-root. |
| [`Dockerfile.worker`](./Dockerfile.worker) | Same, for `cmd/worker`. No exposed port. |
| [`fly.toml`](./fly.toml) | API app — HTTP service, health check, autoscaling. |
| [`fly.worker.toml`](./fly.worker.toml) | Worker app — no HTTP service. |

## Notes

**Why two deployments and not one process.** The API scales on request rate, the workers on
queue depth. Sharing a process means one signal has to serve both. It also matters if Tier 3
rendering is ever self-hosted: Chrome's memory profile must not sit next to the API. See
[ADR 0005](../docs/decisions/0005-adapter-ladder.md).

**The worker never auto-stops.** A suspended worker is a stalled pipeline, and the pipeline
has states that park for minutes waiting on a user. The API may suspend freely.

`CGO_ENABLED=0` keeps the binaries static. Do not add a dependency that needs cgo without
revisiting the base image.
