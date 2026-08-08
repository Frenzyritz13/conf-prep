package jobs

// normalizeArgs is the River job payload for the normalize stage.
type normalizeArgs struct {
	ConferenceID string `json:"conference_id"`
}

// Kind implements river.JobArgs.
func (normalizeArgs) Kind() string { return "normalize" }
