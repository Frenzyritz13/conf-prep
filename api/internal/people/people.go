// Package people deduplicates speakers across talks.
//
// Naive pairwise comparison is O(n^2). Blocking on the double-metaphone of the surname
// bounds it to O(n*b); within a block, Jaro-Winkler scores full names because it weights
// matching prefixes, which suits short personal names better than raw edit distance.
package people

import (
	"context"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Dedupe collapses speaker duplicates and returns the survivors plus a remap table.
func Dedupe(ctx context.Context, in []core.Speaker) (out []core.Speaker, remap map[string]string, err error) {
	panic("TODO")
}
