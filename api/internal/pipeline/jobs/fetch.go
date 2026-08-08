package jobs

// fetchArgs is the River job payload for the fetch stage.
type fetchArgs struct {
	ConferenceID string `json:"conference_id"`
}

// Kind implements river.JobArgs.
func (fetchArgs) Kind() string { return "fetch" }
