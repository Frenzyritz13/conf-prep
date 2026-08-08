package core

// PipelineState is the persisted FSM state of a conference ingestion.
//
// The two AWAITING_* states park indefinitely with no worker running: they resume only
// on user input. This is why the pipeline cannot be a job that runs to completion.
type PipelineState string

const (
	StateResolving            PipelineState = "RESOLVING"
	StateAwaitingEventConfirm PipelineState = "AWAITING_EVENT_CONFIRM" // gate 1
	StateFetching             PipelineState = "FETCHING"
	StateExtracting           PipelineState = "EXTRACTING"
	StateNormalizing          PipelineState = "NORMALIZING"
	StateAwaitingSelection    PipelineState = "AWAITING_SELECTION" // gate 2
	StateGenerating           PipelineState = "GENERATING"
	StateReady                PipelineState = "READY"
	StateFailed               PipelineState = "FAILED"
)

// transitions is the whitelist of legal edges. Guarding transitions here keeps an
// at-least-once redelivery from advancing state twice.
var transitions = map[PipelineState][]PipelineState{
	StateResolving:            {StateAwaitingEventConfirm, StateFailed},
	StateAwaitingEventConfirm: {StateFetching, StateFailed},
	StateFetching:             {StateExtracting, StateFailed},
	StateExtracting:           {StateNormalizing, StateFailed},
	StateNormalizing:          {StateAwaitingSelection, StateFailed},
	StateAwaitingSelection:    {StateGenerating, StateFailed},
	StateGenerating:           {StateReady, StateFailed},
	StateReady:                {StateFetching}, // re-scrape on content-hash change
	StateFailed:               {StateResolving},
}

// CanTransition reports whether from -> to is a legal edge.
func CanTransition(from, to PipelineState) bool {
	for _, allowed := range transitions[from] {
		if allowed == to {
			return true
		}
	}
	return false
}

// IsGate reports whether s waits on user input rather than a worker.
func (s PipelineState) IsGate() bool {
	return s == StateAwaitingEventConfirm || s == StateAwaitingSelection
}
