import { ScrollView } from 'react-native';
import { Screen } from '../../../src/components/ui/Screen';
import { IdeaList } from '../../../src/features/prep/IdeaList';
import { ResourceList } from '../../../src/features/prep/ResourceList';
import { ConceptPanel } from '../../../src/features/xray/ConceptPanel';

/** Generated project ideas plus validated prep resources. */
export default function PrepScreen() {
  return (
    <Screen>
      <ScrollView>
        <IdeaList ideas={[]} />
        <ResourceList resources={[]} />
      </ScrollView>
      <ConceptPanel screen="/conference/[id]/prep" traces={[]} />
    </Screen>
  );
}
