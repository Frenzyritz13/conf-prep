import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../src/components/ui/Screen';
import { CandidateList } from '../../src/features/ingest/CandidateList';

/** Gate 1: confirm which event was meant before any scraping happens. */
export default function ResolveScreen() {
  const { jobId } = useLocalSearchParams<{ jobId: string }>();
  void jobId;

  return (
    <Screen>
      <CandidateList candidates={[]} onPick={() => {}} />
    </Screen>
  );
}
