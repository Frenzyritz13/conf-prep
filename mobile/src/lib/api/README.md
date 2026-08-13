# mobile/src/lib/api/

The HTTP client and its types.

## Files

| File | Purpose |
|---|---|
| [`schema.d.ts`](./schema.d.ts) | **Generated** from the OpenAPI spec. Do not edit. |
| [`types.ts`](./types.ts) | Thin aliases over `schema.d.ts`, plus the `isScheduled` guard. |
| [`client.ts`](./client.ts) | `ApiClient` — one method per endpoint. |

## Notes

**`types.ts` aliases, it does not define.** [`contracts/openapi.yaml`](../../../../contracts/README.md)
is the single source of truth, so client types cannot drift from the wire format. To add a
field, change the spec and run `npm run gen:api` — never widen a type here.

**Optionality is information.** Anything not `required` in the spec is optional here.
`Talk.startsAt`/`endsAt` are genuinely optional because some conferences publish the lineup
before the timetable, which is why `isScheduled` exists rather than a cast.

Every mutation sends an **`Idempotency-Key`**. Mobile connections drop and clients retry; a
retry must not enqueue a second scrape.

Talk listing is **cursor-based** (keyset), not page-numbered.
