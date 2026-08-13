import { useDeferredValue, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Chip } from '../../components/ui/Chip';
import type { Entity } from '../../lib/api/types';
import { theme } from '../../theme';
import { ConceptBadge } from '../xray/ConceptBadge';
import { FACET_LABEL, groupByFacet } from './facets';
import { useSelection } from './useSelection';

/**
 * Gate 2. Filtering uses useDeferredValue so the text input stays responsive while a
 * few hundred chips re-render at lower priority.
 */
export function FacetedSelector({ entities }: { entities: Entity[] }) {
  const [filter, setFilter] = useState('');
  const deferredFilter = useDeferredValue(filter);
  const { has, toggle, count } = useSelection();

  const visible = entities.filter((e) =>
    e.name.toLowerCase().includes(deferredFilter.toLowerCase()),
  );
  const groups = groupByFacet(visible);

  return (
    <ScrollView>
      <TextInput
        value={filter}
        onChangeText={setFilter}
        placeholder="Filter technologies"
        placeholderTextColor={theme.color.textMuted}
        style={styles.filter}
      />
      <ConceptBadge label={`deferred filter · ${count} selected`} />

      {groups.map((g) => (
        <View key={g.kind} style={styles.group}>
          <Text style={styles.heading}>{FACET_LABEL[g.kind]}</Text>
          <View style={styles.chips}>
            {g.items.map((e) => (
              <Chip key={e.id} label={e.name} selected={has(e.id)} onPress={() => toggle(e.id)} />
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  filter: {
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: theme.radius.md,
    color: theme.color.text,
    padding: theme.space.sm,
    marginBottom: theme.space.sm,
  },
  group: { marginTop: theme.space.lg, gap: theme.space.sm },
  heading: { color: theme.color.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.sm },
});
