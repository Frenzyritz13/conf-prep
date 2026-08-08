// Package normalize collapses raw mentions onto canonical entities.
//
// Unknown surfaces are matched two ways: pg_trgm similarity for lexical near-misses
// (casing, typos) and pgvector cosine for semantic ones ("k8s" ~ "Kubernetes"). The
// resulting candidate pairs are merged transitively with union-find.
package normalize

import (
	"context"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Normalize maps mentions to canonical entity IDs and returns the links to persist.
func Normalize(ctx context.Context, mentions []any) ([]core.TalkEntity, []core.Entity, error) {
	panic("TODO")
}
