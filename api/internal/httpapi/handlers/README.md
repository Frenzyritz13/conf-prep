# api/internal/httpapi/handlers/

Implementations of the generated server interface.

## Files

| File | Purpose |
|---|---|
| [`handlers.go`](./handlers.go) | `Handlers` struct carrying shared dependencies. |

## Notes

One method per operation in [`openapi.yaml`](../../../../contracts/README.md). The generated
strict-server interface will not compile until every operation has one, which is the point.

Handlers **translate and delegate**: parse input, call a domain package or enqueue a job,
map the result to the response type. Business logic that lives here is logic that cannot be
tested without HTTP.

Mutations return `202` with a state, not a finished result. The pipeline is asynchronous and
has states that wait on the user.
