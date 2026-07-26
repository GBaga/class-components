import type { SWApiResponse, SWCharacter } from '../types';

const BASE_URL = 'https://swapi.dev/api';

export const fetchCharacters = async (searchTerm: string = '', page: number = 1): Promise<SWApiResponse> => {
  const url = searchTerm 
    ? `${BASE_URL}/people/?search=${encodeURIComponent(searchTerm)}&page=${page}`
    : `${BASE_URL}/people/?page=${page}`;
    
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  
  return await response.json();
};

export const fetchCharacterById = async (id: string | number): Promise<SWCharacter> => {
  const url = `${BASE_URL}/people/${id}/`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  
  return await response.json();
};
