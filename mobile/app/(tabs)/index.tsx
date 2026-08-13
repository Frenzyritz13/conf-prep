import { Text } from 'react-native';
import { Screen } from '../../src/components/ui/Screen';
import { theme } from '../../src/theme';

/** Conferences the user has already ingested. Reads from the local replica first. */
export default function MyConferencesScreen() {
  return (
    <Screen>
      <Text style={{ color: theme.color.text }}>TODO: list ingested conferences</Text>
    </Screen>
  );
}
