// Package resolve turns a conference name into candidate events. Names repeat across
// years and regions, so this never auto-picks: it returns candidates for gate 1.
package resolve

import "context"

// Candidate is one possible event match, shown to the user for confirmation.
type Candidate struct {
	Name        string
	Year        int
	Location    string
	ScheduleURL string
	Confidence  float64
}

// Search queries the search provider and ranks candidates.
func Search(ctx context.Context, query string) ([]Candidate, error) { panic("TODO") }
