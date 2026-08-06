import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useCharacterDetail } from '../../hooks/useCharacterDetail';
import { fetchCharacterById } from '../../api/swapi';
import React from 'react';

vi.mock('../../api/swapi', () => ({
  fetchCharacterById: vi.fn(),
}));

const mockFetchCharacterById = vi.mocked(fetchCharacterById);

const mockCharacter = {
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
};

describe('useCharacterDetail', () => {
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

  it('should not fetch when id is null', () => {
    const { result } = renderHook(() => useCharacterDetail(null), { wrapper });
    
    expect(result.current.isLoading).toBe(false); // pending but not actually loading data since enabled: false
    expect(result.current.character).toBeNull();
    expect(mockFetchCharacterById).not.toHaveBeenCalled();
  });

  it('should fetch character detail and update state on success', async () => {
    mockFetchCharacterById.mockResolvedValueOnce(mockCharacter);
    
    const { result } = renderHook(() => useCharacterDetail('1'), { wrapper });
    
    expect(result.current.isLoading).toBe(true);
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(result.current.character).toEqual(mockCharacter);
    expect(result.current.error).toBeNull();
    expect(mockFetchCharacterById).toHaveBeenCalledWith('1');
  });

  it('should update state on API error', async () => {
    mockFetchCharacterById.mockRejectedValueOnce(new Error('API failed'));
    
    const { result } = renderHook(() => useCharacterDetail('1'), { wrapper });
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(result.current.character).toBeNull();
    expect(result.current.error).toBe('API failed');
  });

  it('should use cached data on subsequent calls with same id', async () => {
    mockFetchCharacterById.mockResolvedValueOnce(mockCharacter);
    
    const { result, rerender } = renderHook(({ id }) => useCharacterDetail(id), {
      initialProps: { id: '1' },
      wrapper
    });
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(mockFetchCharacterById).toHaveBeenCalledTimes(1);
    
    // Unmount and remount with same ID
    rerender({ id: '1' });
    
    expect(result.current.character).toEqual(mockCharacter);
    expect(mockFetchCharacterById).toHaveBeenCalledTimes(1); // Still 1, fetched from cache
  });
});
