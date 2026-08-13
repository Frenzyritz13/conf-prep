import { StyleSheet, Text, View } from 'react-native';
import type { ConceptTrace } from '../../lib/api/types';
import { theme } from '../../theme';
import { conceptsForScreen } from './clientConcepts';
import { useXray } from './XrayProvider';

/**
 * Expandable panel listing everything that ran for the current screen: measured
 * server traces first, then the statically-declared client-side techniques.
 */
export function ConceptPanel({
  screen,
  traces,
}: {
  screen: string;
  traces: ConceptTrace[];
}) {
  const { enabled } = useXray();
  if (!enabled) return null;

  const clientSide = conceptsForScreen(screen);

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>What just ran</Text>
      {traces.map((t) => (
        <View key={t.id} style={styles.row}>
          <Text style={styles.name}>{t.displayName}</Text>
          <Text style={styles.detail}>{t.explanation}</Text>
          <Text style={styles.metric}>{t.durationMs} ms</Text>
        </View>
      ))}
      {clientSide.map((c) => (
        <View key={c.concept} style={styles.row}>
          <Text style={styles.name}>{c.displayName}</Text>
          <Text style={styles.detail}>{c.explanation}</Text>
          <Text style={styles.metric}>on device</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderTopWidth: 1,
    borderColor: theme.color.xray,
    backgroundColor: theme.color.surface,
    padding: theme.space.md,
    gap: theme.space.md,
  },
  heading: { color: theme.color.xray, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  row: { gap: 2 },
  name: { color: theme.color.text, fontSize: 14, fontWeight: '600' },
  detail: { color: theme.color.textMuted, fontSize: 12, lineHeight: 17 },
  metric: { color: theme.color.xray, fontSize: 11, fontVariant: ['tabular-nums'] },
});
