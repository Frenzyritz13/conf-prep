/**
 * Client-side algorithms, declared statically per screen.
 *
 * Server-side concepts arrive as ConceptTrace rows with real measurements. Client-side
 * ones cannot be measured the same way, so they are declared here and rendered by the
 * same toggle. Keep this list honest: if a screen stops using a technique, remove it.
 */
export interface ClientConcept {
  concept: string;
  displayName: string;
  explanation: string;
  /** Route the technique is used on, matching the expo-router path. */
  screen: string;
}

export const CLIENT_CONCEPTS: ClientConcept[] = [
  {
    screen: '/conference/[id]/talks',
    concept: 'list-virtualization',
    displayName: 'List virtualization (windowing)',
    explanation:
      'Only the rows near your viewport exist as real views. Scrolling recycles them, so a 340-talk schedule costs about the same as a 10-talk one.',
  },
  {
    screen: '/conference/[id]/select',
    concept: 'set-intersection',
    displayName: 'Set intersection',
    explanation:
      'Your picks are held as a hash set, so filtering talks down to the ones matching your selection is a constant-time lookup per talk instead of a scan.',
  },
  {
    screen: '/conference/[id]/select',
    concept: 'deferred-value',
    displayName: 'Deferred rendering',
    explanation:
      'Typing in the filter updates the text box immediately but re-renders the long results list at a lower priority, so keystrokes never feel blocked.',
  },
  {
    screen: '/(tabs)/search',
    concept: 'debounce',
    displayName: 'Debouncing',
    explanation:
      'Waits for a pause in typing before searching, turning one request per keystroke into one request per thought.',
  },
  {
    screen: '/conference/[id]/schedule',
    concept: 'sweep-line',
    displayName: 'Sweep line overlap detection',
    explanation:
      'Sorts your talks by start time and sweeps once through them to find every clash, rather than comparing every pair.',
  },
];

export function conceptsForScreen(screen: string): ClientConcept[] {
  return CLIENT_CONCEPTS.filter((c) => c.screen === screen);
}
