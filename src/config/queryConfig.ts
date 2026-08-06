import { QueryClient } from '@tanstack/react-query';

const DEFAULT_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const CACHE_TTL = Number(import.meta.env.VITE_QUERY_CACHE_TTL) || DEFAULT_CACHE_TTL;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_TTL,
      gcTime: CACHE_TTL * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
