# api/internal/httpapi/

The HTTP boundary. Handler signatures are generated from
[`contracts/openapi.yaml`](../../../contracts/README.md); this package implements them.

## Files

| File | Purpose |
|---|---|
| [`router.go`](./router.go) | chi router construction and middleware order. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`handlers/`](./handlers/README.md) | Endpoint implementations. |
| [`middleware/`](./middleware/README.md) | Auth, idempotency, rate limiting, request logging. |
| [`gen/`](./gen/README.md) | oapi-codegen output. **Generated. Do not edit.** |

## Notes

**Read and write paths are deliberately different shapes** (CQRS-lite). Reads use keyset
pagination and the entity→talks inverted index. Writes open a transaction, upsert, enqueue a
River job, and return `202`.

**Handlers never do pipeline work inline.** Scraping a conference takes minutes; the client
is a phone that will background the app. Enqueue and return.

Along with [`pipeline`](../pipeline/README.md), this is the only package permitted to import
several domain packages at once.

**Spec first.** Change `openapi.yaml`, run `make gen`, then implement the new interface
method. Going the other way leaves the client's generated types wrong.
