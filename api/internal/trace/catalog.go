package trace

import "github.com/Frenzyritz13/conf-prep/api/internal/core"

// Catalog holds the user-facing copy for each concept: what it is and why it is used
// here. Kept beside the emitter so adding a concept means adding its explanation.
var Catalog = map[core.Concept]struct {
	DisplayName string
	Explanation string
}{
	core.ConceptAhoCorasick: {
		DisplayName: "Aho–Corasick multi-pattern matching",
		Explanation: "Scans every talk once for all known technology names at the same time, using a trie with failure links. Finds all matches in a single pass instead of one search per name.",
	},
	core.ConceptUnionFind: {
		DisplayName: "Union–find (disjoint set)",
		Explanation: "Merges different spellings of the same technology. Because 'React' ~ 'ReactJS' and 'ReactJS' ~ 'react.js', all three collapse to one entry transitively.",
	},
	core.ConceptSweepLine: {
		DisplayName: "Sweep line overlap detection",
		Explanation: "Sorts your talks by start time and sweeps through them with a heap of end times to find every clash in one pass.",
	},
}
