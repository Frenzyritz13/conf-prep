import { Screen } from '../../src/components/ui/Screen';
import { SearchForm } from '../../src/features/ingest/SearchForm';

/** Entry point: search a conference by name. URL entry arrives via the share sheet. */
export default function SearchScreen() {
  return (
    <Screen>
      <SearchForm onQuery={() => {}} />
    </Screen>
  );
}
