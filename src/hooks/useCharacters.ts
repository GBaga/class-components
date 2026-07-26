import { useState, useEffect } from 'react';
import { fetchCharacters } from '../api/swapi';
import type { SWCharacter } from '../types';

export function useCharacters(searchTerm: string, page: number = 1) {
  const [results, setResults] = useState<SWCharacter[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    const loadCharacters = async () => {
      setIsLoading(true);
      setApiError(null);
      
      try {
        const data = await fetchCharacters(searchTerm, page);
        if (isMounted) {
          setResults(data.results);
          setTotalCount(data.count);
          setIsLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          const message = error instanceof Error ? error.message : 'An unknown error occurred';
          setApiError(message);
          setResults([]);
          setTotalCount(0);
          setIsLoading(false);
        }
      }
    };

    loadCharacters();

    return () => {
      isMounted = false;
    };
  }, [searchTerm, page]);

  return { results, totalCount, isLoading, apiError };
}
