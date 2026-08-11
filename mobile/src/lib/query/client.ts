import { QueryClient } from '@tanstack/react-query';

/**
 * Conference data is effectively static once scraped, so staleTime is long and we
 * lean on stale-while-revalidate: the venue case is "show me something instantly on
 * bad wifi", not "be perfectly fresh".
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 60,
        gcTime: 1000 * 60 * 60 * 24,
        retry: 2,
        refetchOnReconnect: true,
      },
    },
  });
}
