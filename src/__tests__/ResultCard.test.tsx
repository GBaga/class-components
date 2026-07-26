import { render, screen } from '@testing-library/react';
import ResultCard from '../components/ResultCard';
import type { SWCharacter } from '../types';

const mockCharacter: SWCharacter = {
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

describe('ResultCard', () => {
  it('displays the character name', () => {
    render(<ResultCard character={mockCharacter} />);
    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
  });

  it('displays the birth year', () => {
    render(<ResultCard character={mockCharacter} />);
    expect(screen.getByText('19BBY')).toBeInTheDocument();
  });

  it('displays the gender', () => {
    render(<ResultCard character={mockCharacter} />);
    expect(screen.getByText('male')).toBeInTheDocument();
  });

  it('displays the height with cm suffix', () => {
    render(<ResultCard character={mockCharacter} />);
    expect(screen.getByText('172 cm')).toBeInTheDocument();
  });

  it('displays the mass with kg suffix', () => {
    render(<ResultCard character={mockCharacter} />);
    expect(screen.getByText('77 kg')).toBeInTheDocument();
  });

  it('displays all detail labels correctly', () => {
    render(<ResultCard character={mockCharacter} />);
    expect(screen.getByText('Birth Year:')).toBeInTheDocument();
    expect(screen.getByText('Gender:')).toBeInTheDocument();
    expect(screen.getByText('Height:')).toBeInTheDocument();
    expect(screen.getByText('Mass:')).toBeInTheDocument();
  });

  it('handles character with unknown values', () => {
    const unknownCharacter: SWCharacter = {
      ...mockCharacter,
      height: 'unknown',
      mass: 'unknown',
      birth_year: 'unknown',
      gender: 'n/a',
    };
    render(<ResultCard character={unknownCharacter} />);
    expect(screen.getByText('unknown cm')).toBeInTheDocument();
    expect(screen.getByText('unknown kg')).toBeInTheDocument();
    expect(screen.getByText('n/a')).toBeInTheDocument();
  });
});
