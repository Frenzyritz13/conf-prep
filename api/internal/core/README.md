# api/internal/core/

Every domain type in the system. **Depends on nothing** in this repo — that is the whole
point.

## Files

| File | Purpose |
|---|---|
| [`conference.go`](./conference.go) | `Conference`, `Talk`, `Speaker`, `SourcePlatform`. |
| [`entity.go`](./entity.go) | `Entity`, `EntityKind`, `TalkEntity`. |
| [`trace.go`](./trace.go) | `Concept` constants and `ConceptTrace`. |
| [`state.go`](./state.go) | `PipelineState`, the legal-transition whitelist, `CanTransition`, `IsGate`. |

## Notes

**Why one package instead of per-domain types.** Splitting `Talk` into a `conference`
package and `Entity` into an `entity` package works until the co-occurrence graph needs
`Entity → []Talk` while `Talk` already holds `[]Entity` — an import cycle, fixable only by
a refactor across a dozen packages. One dependency-free types package avoids it permanently.
Full rationale in [ADR 0003](../../../docs/decisions/0003-core-types-package.md).

**Types here, algorithms elsewhere.** `entity.go` has `Entity`;
[`normalize/unionfind`](../normalize/unionfind/README.md) has the merge algorithm.

`EntityKind` exists because talks mention things at very different levels — languages,
frameworks, products, specs, concepts, vendors. Flattening them into one list makes the
selection UI unusable, so the kind is carried through to the client and used to facet it.

**`transitions` in `state.go` is a guard, not documentation.** River delivers at-least-once;
the whitelist is what stops a redelivered job advancing state twice.
