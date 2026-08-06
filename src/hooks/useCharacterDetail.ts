import { useQuery } from '@tanstack/react-query';
import { fetchCharacterById } from '../api/swapi';
import { characterKeys } from '../api/queryKeys';

export function useCharacterDetail(id: string | null) {
  const { data, isLoading, error } = useQuery({
    queryKey: characterKeys.detail(id!),
    queryFn: () => fetchCharacterById(id!),
    enabled: !!id,
  });

  return {
    character: data ?? null,
    isLoading,
    error: error instanceof Error ? error.message : error ? String(error) : null,
  };
}
