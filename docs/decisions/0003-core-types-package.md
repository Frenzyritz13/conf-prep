# 0003 — All domain types live in internal/core

- **Status:** accepted
- **Date:** 2026-08-07

## Context

The obvious Go layout puts `Talk` in a `conference` package and `Entity` in an `entity`
package, each owning its types and behaviour.

## Decision

Every domain type lives in [internal/core](../../api/internal/core/), which depends on
nothing else in the repo. Algorithms live in their own domain packages.

## Consequences

Per-domain type ownership works right up until the co-occurrence graph needs
`Entity → []Talk` while `Talk` already holds `[]Entity`. That is an import cycle, and the
fix is a refactor across a dozen packages. One dependency-free types package sidesteps it
permanently.

The split to hold in mind: `core/entity.go` has the **type**,
`normalize/unionfind/` has the **algorithm**. Types are shared; algorithms are owned.

Cost: `core` will grow, and it has no behaviour to justify its size. That is an accepted
trade for a dependency graph that stays a DAG. The associated rule — domain packages do not
import each other, and composition happens only in `pipeline` and `httpapi` — is recorded
in [CLAUDE.md](../../CLAUDE.md).
