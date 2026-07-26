import { renderHook, waitFor } from '@testing-library/react';
import { useCharacters } from '../../hooks/useCharacters';
import { fetchCharacters } from '../../api/swapi';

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
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initially set isLoading to true', () => {
    // Return an unresolved promise to keep it in loading state
    mockFetchCharacters.mockReturnValue(new Promise(() => {}));
    
    const { result } = renderHook(() => useCharacters(''));
    
    expect(result.current.isLoading).toBe(true);
    expect(result.current.results).toEqual([]);
    expect(result.current.totalCount).toBe(0);
    expect(result.current.apiError).toBeNull();
  });

  it('should fetch characters and update state on success', async () => {
    mockFetchCharacters.mockResolvedValueOnce(mockResponse);
    
    const { result } = renderHook(() => useCharacters('Luke', 1));
    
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
    
    const { result } = renderHook(() => useCharacters(''));
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(result.current.results).toEqual([]);
    expect(result.current.totalCount).toBe(0);
    expect(result.current.apiError).toBe('API failed');
  });

  it('should refetch when searchTerm or page changes', async () => {
    mockFetchCharacters.mockResolvedValue(mockResponse);
    
    const { result, rerender } = renderHook(
      ({ searchTerm, page }) => useCharacters(searchTerm, page),
      { initialProps: { searchTerm: 'Luke', page: 1 } }
    );
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(mockFetchCharacters).toHaveBeenCalledTimes(1);
    expect(mockFetchCharacters).toHaveBeenCalledWith('Luke', 1);
    
    rerender({ searchTerm: 'Luke', page: 2 });
    
    await waitFor(() => {
      expect(mockFetchCharacters).toHaveBeenCalledTimes(2);
    });
    expect(mockFetchCharacters).toHaveBeenCalledWith('Luke', 2);
  });
});
