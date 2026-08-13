import { StyleSheet, Text, View } from 'react-native';
import type { Resource } from '../../lib/api/types';
import { theme } from '../../theme';

/**
 * Prep links. Every URL here was liveness-checked server-side before it shipped —
 * the model ranks and annotates, it never authors URLs.
 */
export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <View style={styles.root}>
      {resources.map((r, i) => (
        <View key={i} style={styles.row}>
          <Text style={styles.kind}>{r.kind}</Text>
          <Text style={styles.title}>{r.title}</Text>
          <Text style={styles.note}>{r.note}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: theme.space.md },
  row: { gap: 2 },
  kind: { color: theme.color.accent, fontSize: 10, textTransform: 'uppercase' },
  title: { color: theme.color.text, fontSize: 15 },
  note: { color: theme.color.textMuted, fontSize: 12 },
});
