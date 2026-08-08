// Package unionfind is a disjoint-set forest with path compression and union by rank.
//
// Alias equivalence is transitive and pairs arrive in arbitrary order, which is exactly
// the case union-find handles and repeated UPDATE ... SET canonical_id does not.
package unionfind

// Set is a disjoint-set forest over string keys.
type Set struct {
	parent map[string]string
	rank   map[string]int
}

// New returns an empty forest.
func New() *Set { panic("TODO") }

// Find returns the representative of x, compressing the path it walks.
func (s *Set) Find(x string) string { panic("TODO") }

// Union merges the sets containing a and b, attaching the shorter tree to the taller.
func (s *Set) Union(a, b string) { panic("TODO") }

// Groups returns the final partition, keyed by representative.
func (s *Set) Groups() map[string][]string { panic("TODO") }
