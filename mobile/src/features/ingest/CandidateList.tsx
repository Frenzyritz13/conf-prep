import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../../theme';

export interface Candidate {
  name: string;
  year: number;
  location: string;
  scheduleUrl: string;
}

/**
 * Gate 1. Conference names repeat across years and regions, so the resolver never
 * auto-picks — the user confirms which event they mean before anything is scraped.
 */
export function CandidateList({
  candidates,
  onPick,
}: {
  candidates: Candidate[];
  onPick: (index: number) => void;
}) {
  void onPick;
  return (
    <View style={styles.list}>
      {candidates.map((c, i) => (
        <Text key={i} style={styles.item}>
          {c.name} {c.year} — {c.location}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: theme.space.sm },
  item: { color: theme.color.text, fontSize: 16 },
});
