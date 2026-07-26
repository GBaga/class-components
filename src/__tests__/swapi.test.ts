import { fetchCharacters, fetchCharacterById } from '../api/swapi';
import type { SWApiResponse, SWCharacter } from '../types';

const mockResponse: SWApiResponse = {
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

const mockCharacter: SWCharacter = mockResponse.results[0];

describe('fetchCharacters', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('calls the correct URL without a search term', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);

    await fetchCharacters('');

    expect(globalThis.fetch).toHaveBeenCalledWith('https://swapi.dev/api/people/?page=1');
  });

  it('calls the correct URL with a search term', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);

    await fetchCharacters('Luke');

    expect(globalThis.fetch).toHaveBeenCalledWith(
      'https://swapi.dev/api/people/?search=Luke&page=1'
    );
  });

  it('encodes special characters in the search term', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);

    await fetchCharacters('Obi-Wan Kenobi');

    expect(globalThis.fetch).toHaveBeenCalledWith(
      'https://swapi.dev/api/people/?search=Obi-Wan%20Kenobi&page=1'
    );
  });

  it('returns parsed character data on success', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    } as Response);

    const result = await fetchCharacters('Luke');

    expect(result).toEqual(mockResponse);
    expect(result.results).toHaveLength(1);
    expect(result.results[0].name).toBe('Luke Skywalker');
  });

  it('throws an error when the response status is 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    } as Response);

    await expect(fetchCharacters('nonexistent')).rejects.toThrow(
      'API error: 404 Not Found'
    );
  });

  it('throws an error when the response status is 500', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    } as Response);

    await expect(fetchCharacters('')).rejects.toThrow(
      'API error: 500 Internal Server Error'
    );
  });

  it('throws an error when fetch rejects (network failure)', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network error'));

    await expect(fetchCharacters('')).rejects.toThrow('Network error');
  });
});

describe('fetchCharacterById', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('calls the correct URL with the provided ID', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockCharacter),
    } as Response);

    await fetchCharacterById(1);

    expect(globalThis.fetch).toHaveBeenCalledWith('https://swapi.dev/api/people/1/');
  });
});
