import { renderHook, waitFor } from '@testing-library/react';
import { useCharacters } from '../../hooks/useCharacters';
import { fetchCharacters } from '../../api/swapi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

vi.mock('../../api/swapi', () => ({
  fetchCharacters: vi.fn(),
}));

const mockFetchCharacters = vi.mocked(fetchCharacters);

const mockResponse = {
  count: 1,
  next: null,
  previous: null,
  results: [
    {
      name: 'Luke Skywalker',
      height: '172',
      mass: '77',
      hair_color: 'blond',
      skin_color: 'fair',
      eye_color: 'blue',
      birth_year: '19BBY',
      gender: 'male',
      url: 'https://swapi.dev/api/people/1/',
      homeworld: 'url',
      films: [],
      species: [],
      vehicles: [],
      starships: [],
      created: '',
      edited: ''
    },
  ],
};

describe('useCharacters', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
          gcTime: Infinity,
          staleTime: Infinity,
        },
      },
    });
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  it('should initially set isLoading to true', () => {
    mockFetchCharacters.mockReturnValue(new Promise(() => {}));
    
    const { result } = renderHook(() => useCharacters(''), { wrapper });
    
    expect(result.current.isLoading).toBe(true);
    expect(result.current.results).toEqual([]);
    expect(result.current.totalCount).toBe(0);
    expect(result.current.apiError).toBeNull();
  });

  it('should fetch characters and update state on success', async () => {
    mockFetchCharacters.mockResolvedValueOnce(mockResponse);
    
    const { result } = renderHook(() => useCharacters('Luke', 1), { wrapper });
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(result.current.results).toEqual(mockResponse.results);
    expect(result.current.totalCount).toBe(1);
    expect(result.current.apiError).toBeNull();
    expect(mockFetchCharacters).toHaveBeenCalledWith('Luke', 1);
  });

  it('should update state on API error', async () => {
    mockFetchCharacters.mockRejectedValueOnce(new Error('API failed'));
    
    const { result } = renderHook(() => useCharacters(''), { wrapper });
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(result.current.results).toEqual([]);
    expect(result.current.totalCount).toBe(0);
    expect(result.current.apiError).toBe('API failed');
  });

  it('should refetch when searchTerm or page changes and use cache', async () => {
    mockFetchCharacters.mockResolvedValue(mockResponse);
    
    const { result, rerender } = renderHook(
      ({ searchTerm, page }) => useCharacters(searchTerm, page),
      { 
        initialProps: { searchTerm: 'Luke', page: 1 },
        wrapper 
      }
    );
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(mockFetchCharacters).toHaveBeenCalledTimes(1);
    expect(mockFetchCharacters).toHaveBeenCalledWith('Luke', 1);
    
    // Rerender with different props
    rerender({ searchTerm: 'Luke', page: 2 });
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(mockFetchCharacters).toHaveBeenCalledTimes(2);
    expect(mockFetchCharacters).toHaveBeenCalledWith('Luke', 2);

    // Rerender with previous props (should use cache)
    rerender({ searchTerm: 'Luke', page: 1 });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    // Should still be 2, because page 1 was cached
    expect(mockFetchCharacters).toHaveBeenCalledTimes(2);
  });
});
