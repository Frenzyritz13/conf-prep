import { StyleSheet, Text, View } from 'react-native';
import type { Talk } from '../../lib/api/types';
import { theme } from '../../theme';
import { ConceptBadge } from '../xray/ConceptBadge';
import { findConflicts } from './overlaps';

/** Shows the selected talks on a time axis and flags clashes. */
export function ConflictGrid({ talks }: { talks: Talk[] }) {
  const conflicts = findConflicts(talks);

  return (
    <View style={styles.root}>
      <ConceptBadge label={`sweep line · ${conflicts.length} clashes`} />
      {conflicts.map((c, i) => (
        <Text key={i} style={styles.clash}>
          {c.a.title} ↔ {c.b.title}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: theme.space.sm },
  clash: { color: theme.color.warn, fontSize: 14 },
});
