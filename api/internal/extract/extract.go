// Package extract finds technology mentions in talk text.
//
// Two passes. Pass 1 runs an Aho-Corasick automaton over known aliases in a single
// O(n+m+z) scan at zero LLM cost. Pass 2 sends only the residual text to the LLM,
// batched, so spend scales with novelty rather than talk count.
package extract

import (
	"context"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Mention is a raw, pre-normalization hit.
type Mention struct {
	Surface      string
	EvidenceSpan string
	FromTitle    bool
	EntityID     string // set only when pass 1 matched a known alias
}

// Extract runs both passes over talks.
func Extract(ctx context.Context, talks []core.Talk) ([]Mention, error) { panic("TODO") }
