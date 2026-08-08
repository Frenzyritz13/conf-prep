// Package schedule answers "do my picks clash?" and "what is the best set I can attend?".
//
// Overlap detection is a sweep line over start-sorted talks with a min-heap on end times,
// O(n log n). Best-attendable-subset is weighted interval scheduling:
// opt(i) = max(w_i + opt(p(i)), opt(i-1)) over end-sorted talks.
package schedule

import "github.com/Frenzyritz13/conf-prep/api/internal/core"

// Conflict is a pair of selected talks whose times overlap.
type Conflict struct{ A, B core.Talk }

// FindConflicts returns every overlapping pair among talks.
func FindConflicts(talks []core.Talk) []Conflict { panic("TODO") }

// BestSubset returns the maximum-weight set of mutually compatible talks.
func BestSubset(talks []core.Talk, weight map[string]float64) []core.Talk { panic("TODO") }
