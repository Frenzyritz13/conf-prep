# api/

Go module for the conf-prep backend. Two binaries, one module, one shared `internal/` tree.

```
cmd/          entrypoints (server, worker, migrate)
internal/     everything else — not importable from outside this module
```

## Files

| File | Purpose |
|---|---|
| [`go.mod`](./go.mod) | Module definition. Go 1.26. |
| [`sqlc.yaml`](./sqlc.yaml) | sqlc config — SQL in `internal/store/queries` → typed Go in `internal/store/gen`. |
| [`oapi-codegen.yaml`](./oapi-codegen.yaml) | Server-interface generation from [`contracts/openapi.yaml`](../contracts/README.md). |
| [`.golangci.yml`](./.golangci.yml) | Linters. Generated packages are excluded. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`cmd/`](./cmd/README.md) | Binary entrypoints. |
| [`internal/`](./internal/README.md) | All implementation. |

## Import rules

These keep the dependency graph a DAG. Breaking them causes import cycles that are painful
to unwind — see [ADR 0003](../docs/decisions/0003-core-types-package.md).

- `internal/core` depends on **nothing** in this repo. Everything may import it.
- **Types live in `core`, algorithms live in their domain package.**
- **Domain packages do not import each other.** Composition happens only in
  `internal/pipeline` and `internal/httpapi`.
- `internal/trace` may be imported by anything — traces are cross-cutting by design.
- Never import `internal/store/gen` or `internal/httpapi/gen` outside their parent package.

## Notes

Unimplemented functions are `panic("TODO")`, not empty bodies. Empty bodies return zero
values and let half-wired code appear to work; a panic fails loudly.

`go build ./...`, `go vet ./...` and `gofmt -l .` are clean and CI keeps them that way.
