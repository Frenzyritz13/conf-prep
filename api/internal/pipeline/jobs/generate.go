package jobs

// generateArgs is the River job payload for the generate stage.
type generateArgs struct {
	ConferenceID string `json:"conference_id"`
}

// Kind implements river.JobArgs.
func (generateArgs) Kind() string { return "generate" }
