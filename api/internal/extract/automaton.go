package extract

// automaton is an Aho-Corasick trie with failure links, built once from the alias
// dictionary and shared across requests via sync.Once + atomic.Pointer.
type automaton struct{}

// build compiles aliases into the goto/failure/output tables.
func build(aliases []string) *automaton { panic("TODO") }

// findAll returns every alias occurrence in text in one pass.
func (a *automaton) findAll(text string) []match { panic("TODO") }

type match struct {
	alias string
	start int
	end   int
}
