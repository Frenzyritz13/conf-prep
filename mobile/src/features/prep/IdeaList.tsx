import { StyleSheet, Text, View } from 'react-native';
import type { Idea } from '../../lib/api/types';
import { theme } from '../../theme';

/** Generated project ideas, ranked to cover as many selected technologies as possible. */
export function IdeaList({ ideas }: { ideas: Idea[] }) {
  return (
    <View style={styles.root}>
      {ideas.map((idea, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.title}>{idea.title}</Text>
          <Text style={styles.pitch}>{idea.pitch}</Text>
          <Text style={styles.meta}>~{idea.estHours}h · covers {idea.coversEntity.length}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: theme.space.md },
  card: {
    backgroundColor: theme.color.surface,
    borderRadius: theme.radius.md,
    padding: theme.space.md,
    gap: 4,
  },
  title: { color: theme.color.text, fontSize: 16, fontWeight: '600' },
  pitch: { color: theme.color.textMuted, fontSize: 13, lineHeight: 18 },
  meta: { color: theme.color.accent, fontSize: 11 },
});
