/**
 * Minimal design tokens. Kept deliberately small: the visual language is not
 * settled yet, and a premature token set is harder to remove than to add to.
 */
export const theme = {
  color: {
    bg: '#0B0C0E',
    surface: '#15171B',
    border: '#262A31',
    text: '#F2F4F7',
    textMuted: '#98A2B3',
    accent: '#7C5CFF',
    // x-ray mode gets its own accent so instrumented UI is unmistakable
    xray: '#22D3A6',
    warn: '#F5A524',
  },
  space: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 10, pill: 999 },
} as const;

export type Theme = typeof theme;
