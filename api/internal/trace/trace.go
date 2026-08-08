// Package trace records which algorithms actually ran, for the in-app x-ray toggle.
//
// This is a product feature, not debug logging: traces are persisted, served to the
// client, and cached on device. Emit from inside the algorithm rather than the caller,
// so a trace cannot claim something the code did not do.
//
// Writes join the caller's transaction, so an at-least-once redelivery does not
// double-count.
package trace

import (
	"context"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Emitter appends concept traces.
type Emitter interface {
	Emit(ctx context.Context, t core.ConceptTrace) error
}

// Timer measures one algorithm execution and emits on Stop.
type Timer struct{}

// Start begins timing a concept in a pipeline stage.
func Start(ctx context.Context, e Emitter, conferenceID string, stage core.PipelineState, c core.Concept) *Timer {
	panic("TODO")
}

// Stop records duration and outcome counters, then emits.
func (t *Timer) Stop(outcome map[string]any) { panic("TODO") }
