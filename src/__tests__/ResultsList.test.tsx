import { render, screen } from '@testing-library/react';
import ResultsList from '../components/ResultsList';
import type { SWCharacter } from '../types';

const mockCharacters: SWCharacter[] = [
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
  {
    name: 'C-3PO',
    height: '167',
    mass: '75',
    hair_color: 'n/a',
    skin_color: 'gold',
    eye_color: 'yellow',
    birth_year: '112BBY',
    gender: 'n/a',
    url: 'https://swapi.dev/api/people/2/',
    homeworld: 'url',
    films: [],
    species: [],
    vehicles: [],
    starships: [],
    created: '',
    edited: ''
  },
];

describe('ResultsList', () => {
  it('renders the correct number of result cards', () => {
    render(<ResultsList results={mockCharacters} />);
    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.getByText('C-3PO')).toBeInTheDocument();
  });

  it('displays "no results" message when results array is empty', () => {
    render(<ResultsList results={[]} />);
    expect(
      screen.getByText('No characters found. Try a different search term.')
    ).toBeInTheDocument();
  });

  it('renders results grid container when data is provided', () => {
    const { container } = render(<ResultsList results={mockCharacters} />);
    const grid = container.querySelector('.results-grid');
    expect(grid).toBeInTheDocument();
  });

  it('does not render results grid when results are empty', () => {
    const { container } = render(<ResultsList results={[]} />);
    const grid = container.querySelector('.results-grid');
    expect(grid).not.toBeInTheDocument();
  });

  it('renders a single character correctly', () => {
    render(<ResultsList results={[mockCharacters[0]]} />);
    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.queryByText('Darth Vader')).not.toBeInTheDocument();
  });
});
