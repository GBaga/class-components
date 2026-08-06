import { useQuery } from '@tanstack/react-query';
import { fetchCharacters } from '../api/swapi';
import { characterKeys } from '../api/queryKeys';

export function useCharacters(searchTerm: string, page: number = 1) {
  const { data, isLoading, error } = useQuery({
    queryKey: characterKeys.list(searchTerm, page),
    queryFn: () => fetchCharacters(searchTerm, page),
  });

  return {
    results: data?.results ?? [],
    totalCount: data?.count ?? 0,
    isLoading,
    apiError: error instanceof Error ? error.message : error ? String(error) : null,
  };
}
