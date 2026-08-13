# mobile/app/conference/[id]/

Screens for one conference. `id` is available via `useLocalSearchParams`.

## Files

| File | Route | Purpose |
|---|---|---|
| [`_layout.tsx`](./_layout.tsx) | — | Stack navigator and screen titles. |
| [`select.tsx`](./select.tsx) | `/conference/:id/select` | **Gate 2** — pick technologies to prep for. |
| [`talks.tsx`](./talks.tsx) | `/conference/:id/talks` | Full schedule, virtualized. |
| [`schedule.tsx`](./schedule.tsx) | `/conference/:id/schedule` | Selected talks with clashes flagged. |
| [`prep.tsx`](./prep.tsx) | `/conference/:id/prep` | Generated ideas and validated resources. |

## Notes

`select.tsx` is the second pipeline gate. Until the user saves a selection, the server sits at
`AWAITING_SELECTION` and nothing is generated.

Each screen renders a [`ConceptPanel`](../../../src/features/xray/README.md) with its own
route path, so the x-ray toggle shows what ran for *that* screen. **When adding a screen, pass
its route path** or it silently shows nothing.

`talks.tsx` uses FlashList: a 340-talk conference must cost about what 10 would.
