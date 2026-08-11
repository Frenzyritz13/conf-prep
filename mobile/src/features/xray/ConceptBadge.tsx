import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../../theme';
import { useXray } from './XrayProvider';

/**
 * Inline marker rendered next to the UI a technique is responsible for.
 * Renders nothing when x-ray mode is off, so it is safe to leave in the tree.
 */
export function ConceptBadge({ label }: { label: string }) {
  const { enabled } = useXray();
  if (!enabled) return null;

  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.space.sm,
    paddingVertical: 2,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.color.xray,
  },
  text: { color: theme.color.xray, fontSize: 10, fontVariant: ['tabular-nums'] },
});
