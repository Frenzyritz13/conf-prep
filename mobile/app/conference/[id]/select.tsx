import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../../src/components/ui/Screen';
import { FacetedSelector } from '../../../src/features/selection/FacetedSelector';
import { ConceptPanel } from '../../../src/features/xray/ConceptPanel';

/** Gate 2: choose the technologies to prep for. */
export default function SelectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  void id;

  return (
    <Screen>
      <FacetedSelector entities={[]} />
      <ConceptPanel screen="/conference/[id]/select" traces={[]} />
    </Screen>
  );
}
