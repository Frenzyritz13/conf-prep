package jobs

// resolveArgs is the River job payload for the resolve stage.
type resolveArgs struct {
	ConferenceID string `json:"conference_id"`
}

// Kind implements river.JobArgs.
func (resolveArgs) Kind() string { return "resolve" }
