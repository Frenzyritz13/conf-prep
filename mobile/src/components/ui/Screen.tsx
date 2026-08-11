import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '../../theme';

/** Standard screen container. Handles background and base padding only. */
export function Screen({ children }: { children: ReactNode }) {
  return <View style={styles.root}>{children}</View>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.color.bg, padding: theme.space.md },
});
