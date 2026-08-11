import { Screen } from '../../../src/components/ui/Screen';
import { ConflictGrid } from '../../../src/features/schedule/ConflictGrid';
import { ConceptPanel } from '../../../src/features/xray/ConceptPanel';

/** Selected talks on a time axis, with clashes flagged. */
export default function ScheduleScreen() {
  return (
    <Screen>
      <ConflictGrid talks={[]} />
      <ConceptPanel screen="/conference/[id]/schedule" traces={[]} />
    </Screen>
  );
}
