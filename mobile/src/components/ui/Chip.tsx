import { Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '../../theme';

/** Selectable pill. The primary interaction of the entity selector. */
export function Chip({
  label,
  selected = false,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    borderColor: theme.color.border,
    backgroundColor: theme.color.surface,
  },
  selected: { borderColor: theme.color.accent, backgroundColor: theme.color.accent },
  label: { color: theme.color.textMuted, fontSize: 14 },
  labelSelected: { color: theme.color.text, fontWeight: '600' },
});
