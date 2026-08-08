package jobs

// extractArgs is the River job payload for the extract stage.
type extractArgs struct {
	ConferenceID string `json:"conference_id"`
}

// Kind implements river.JobArgs.
func (extractArgs) Kind() string { return "extract" }
