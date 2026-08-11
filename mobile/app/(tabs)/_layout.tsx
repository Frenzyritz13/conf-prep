import { Tabs } from 'expo-router';
import { theme } from '../../src/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.color.accent,
        tabBarStyle: { backgroundColor: theme.color.surface, borderTopColor: theme.color.border },
        headerStyle: { backgroundColor: theme.color.bg },
        headerTintColor: theme.color.text,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'My conferences' }} />
      <Tabs.Screen name="search" options={{ title: 'Find' }} />
    </Tabs>
  );
}
