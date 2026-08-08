// Package pipeline composes the domain packages into the persisted state machine.
// It is the only package permitted to import several domains at once.
package pipeline

import (
	"context"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Advance moves a conference from its current state to next, refusing illegal edges.
// The state write and the follow-on job enqueue must share one transaction.
func Advance(ctx context.Context, conferenceID string, from, to core.PipelineState) error {
	panic("TODO")
}
