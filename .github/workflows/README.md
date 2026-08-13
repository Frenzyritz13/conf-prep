# .github/workflows/

CI. Both workflows are path-filtered, so a client-only change does not run Go jobs.

## Files

| File | Runs on | What it checks |
|---|---|---|
| [`api.yml`](./api.yml) | `api/**`, `contracts/**` | gofmt, vet, build, `go test -race`, golangci-lint, and codegen freshness |
| [`mobile.yml`](./mobile.yml) | `mobile/**`, `contracts/**` | `npm ci`, `tsc --noEmit`, and API-type freshness |
| [`docs.yml`](./docs.yml) | every push and PR | Every relative markdown link resolves |

## Notes

**Both workflows watch `contracts/`**, because a spec change invalidates generated code on
both sides.

`docs.yml` is **not** path-filtered: the per-folder README convention means a rename anywhere
can break links in a folder that was not otherwise touched.

The `codegen-fresh` and `api types fresh` jobs exist because generated code is **committed**
(see [CLAUDE.md](../../CLAUDE.md)). They regenerate and fail on any diff, which is what makes
"committed generated code" safe rather than a drift hazard.
