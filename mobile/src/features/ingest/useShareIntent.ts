/**
 * Receives conference URLs shared into the app from Safari/Chrome.
 *
 * This is the primary ingestion path on mobile: typing a schedule URL on a phone is
 * miserable, but Share -> conf-prep is natural. URL entry is the fallback, not the norm.
 *
 * Requires the iOS share extension target and the Android intent filter, both added by
 * the expo-share-intent config plugin (not yet installed).
 */
export function useShareIntent(): { sharedUrl: string | null } {
  return { sharedUrl: null };
}
