# api/internal/config/

Environment → typed struct, validated at boot.

## Files

| File | Purpose |
|---|---|
| [`config.go`](./config.go) | `Config` and `Load`. |

## Notes

**Fail fast.** `Load` returns an error if anything required is missing, and both binaries
exit on it. A missing `ANTHROPIC_API_KEY` should stop the process at startup, not surface as
a failed job forty minutes into a scrape.

Both [`cmd/server`](../../cmd/server/README.md) and [`cmd/worker`](../../cmd/worker/README.md)
load the same struct even though neither uses every field. One shape is easier to reason
about than two overlapping ones.

Secrets come from the environment only — never from a committed file. `.env` is gitignored;
`.env.example` documents the keys.
