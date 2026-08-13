import { FlashList } from '@shopify/flash-list';
import { Text } from 'react-native';
import { Screen } from '../../../src/components/ui/Screen';
import { ConceptPanel } from '../../../src/features/xray/ConceptPanel';
import type { Talk } from '../../../src/lib/api/types';
import { theme } from '../../../src/theme';

/** Full schedule. Virtualized: a 340-talk conference costs about what 10 would. */
export default function TalksScreen() {
  const talks: Talk[] = [];

  return (
    <Screen>
      <FlashList
        data={talks}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => <Text style={{ color: theme.color.text }}>{item.title}</Text>}
      />
      <ConceptPanel screen="/conference/[id]/talks" traces={[]} />
    </Screen>
  );
}
