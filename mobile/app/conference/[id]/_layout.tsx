import { Stack } from 'expo-router';
import { theme } from '../../../src/theme';

export default function ConferenceLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.color.bg },
        headerTintColor: theme.color.text,
      }}
    >
      <Stack.Screen name="select" options={{ title: 'Pick your stack' }} />
      <Stack.Screen name="talks" options={{ title: 'Talks' }} />
      <Stack.Screen name="schedule" options={{ title: 'Schedule' }} />
      <Stack.Screen name="prep" options={{ title: 'Prep' }} />
    </Stack>
  );
}
