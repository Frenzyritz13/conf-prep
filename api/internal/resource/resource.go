// Package resource assembles prep material. URLs are NEVER model-authored: they come
// from curated per-entity links, a search provider, or a speaker's prior-talk lookup,
// and every one is liveness-checked before it reaches a user. The model only ranks
// and annotates.
package resource

import (
	"context"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Kind distinguishes what a resource is, so the UI can group it.
type Kind string

const (
	KindDocs      Kind = "docs"
	KindRepo      Kind = "repo"
	KindTutorial  Kind = "tutorial"
	KindPriorTalk Kind = "prior_talk"
)

// Resource is a validated, reachable link.
type Resource struct {
	Kind      Kind
	Title     string
	URL       string
	Note      string
	EntityID  string
	Validated bool
}

// Discover gathers, validates and ranks resources for the given entities.
func Discover(ctx context.Context, entities []core.Entity, speakers []core.Speaker) ([]Resource, error) {
	panic("TODO")
}
