# api/internal/generate/

Turns the user's selected technologies into project ideas.

## Files

| File | Purpose |
|---|---|
| [`generate.go`](./generate.go) | `Request`, `Idea`, and the generation call. |

## Notes

Ranking is framed as **set cover**: prefer few projects that exercise many selected
entities, rather than five projects that all cover the same two. Set cover is NP-hard, but
the greedy `(1 + ln n)` approximation is far more than adequate for ordering a handful of
candidates.

Audience is **attendees preparing to learn**, not speakers preparing material. Ideas should
be things to build *before* a talk so it lands, or *after* to consolidate — not conference
demos.

Uses [`llm`](../llm/README.md) with forced tool-use so the output is schema-valid rather
than parsed out of prose.
