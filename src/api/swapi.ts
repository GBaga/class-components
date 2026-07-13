import type { SWApiResponse } from '../types';

const BASE_URL = 'https://swapi.dev/api';

export const fetchCharacters = async (searchTerm: string = ''): Promise<SWApiResponse> => {
  const url = searchTerm 
    ? `${BASE_URL}/people/?search=${encodeURIComponent(searchTerm)}`
    : `${BASE_URL}/people/`;
    
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  
  return await response.json();
};
