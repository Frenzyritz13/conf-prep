// Package generate produces project ideas from a user's selected entities.
//
// Idea ranking is framed as set cover: prefer few projects that exercise many selected
// entities. Set cover is NP-hard, but the greedy (1 + ln n) approximation is more than
// adequate for ranking a handful of candidates.
package generate

import (
	"context"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Request is the input to idea generation.
type Request struct {
	Entities    []core.Entity
	Talks       []core.Talk
	HoursBudget int
	Difficulty  string
}

// Idea is one generated project suggestion.
type Idea struct {
	Title        string
	Pitch        string
	Steps        []string
	CoversEntity []string
	EstHours     int
}

// Ideas generates and ranks project suggestions.
func Ideas(ctx context.Context, req Request) ([]Idea, error) { panic("TODO") }
