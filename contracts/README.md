# contracts/

The HTTP boundary between the Expo client and the Go API, defined once.

**Change this spec first, then run `make gen`.** Never hand-edit generated files. CI fails
if the committed generated code does not match this spec — see
[.github/workflows/](../.github/workflows/README.md).

## Files

| File | Purpose |
|---|---|
| [`openapi.yaml`](./openapi.yaml) | OpenAPI 3.1 spec. Single source of truth for paths, schemas and auth. |

## What it generates

| Target | Tool | Output |
|---|---|---|
| Go server interfaces | `oapi-codegen` (chi strict-server) | [`api/internal/httpapi/gen/`](../api/internal/httpapi/gen/README.md) |
| TS types | `openapi-typescript` | [`mobile/src/lib/api/schema.d.ts`](../mobile/src/lib/api/README.md) |

## Notes

**Required-field discipline matters more than it looks.** Generated TypeScript makes every
field not listed in `required` optional, and that propagates into consuming code. Mark a
field required when the server always produces it.

`Talk.startsAt`/`endsAt` are deliberately **optional**: some conferences publish the lineup
before the timetable. Scheduling code narrows with a type guard rather than assuming times
exist.

`ConceptTrace.outcome` is deliberately **untyped** (`additionalProperties: true`). Each
algorithm reports different counters, and a typed shape per algorithm would mean a schema
change per algorithm. See [ADR 0004](../docs/decisions/0004-concept-traces.md).

Every mutation requires an `Idempotency-Key` header. Mobile connections drop, clients
retry, and a retry must not enqueue the same pipeline job twice.
