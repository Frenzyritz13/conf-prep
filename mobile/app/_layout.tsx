import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { XrayProvider } from '../src/features/xray/XrayProvider';
import { createQueryClient } from '../src/lib/query/client';

/** Root layout. Providers only — no screen logic. */
export default function RootLayout() {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <XrayProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }} />
      </XrayProvider>
    </QueryClientProvider>
  );
}
