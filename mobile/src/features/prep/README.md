# mobile/src/features/prep/

The payoff screen: project ideas and prep resources for the selected technologies.

## Files

| File | Purpose |
|---|---|
| [`IdeaList.tsx`](./IdeaList.tsx) | Generated project ideas. |
| [`ResourceList.tsx`](./ResourceList.tsx) | Docs, repos, tutorials, and the speaker's prior talks. |

## Notes

**Every URL here was liveness-checked server-side.** The model ranks and annotates but never
authors links — see [`api/internal/resource`](../../../../api/internal/resource/README.md). The
client can therefore render links without hedging.

Ideas are ranked to **cover as many selected technologies as possible** with as few projects as
possible, so `coversEntity.length` is worth surfacing rather than hiding.

`prior_talk` resources are often the most useful thing on the screen — speakers usually give
evolved versions of the same talk, so last year's recording beats any documentation page. Worth
visually distinguishing.

This content should be readable offline: it is what someone actually wants on the train to the
venue.
