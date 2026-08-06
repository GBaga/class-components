import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import CharacterDetail from '../../components/CharacterDetail';
import { fetchCharacterById } from '../../api/swapi';
import type { SWCharacter } from '../../types';

vi.mock('../../api/swapi', () => ({
  fetchCharacterById: vi.fn(),
}));

const mockFetchCharacterById = vi.mocked(fetchCharacterById);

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
  films: ['film1', 'film2'],
  species: [],
  vehicles: ['vehicle1'],
  starships: ['starship1', 'starship2', 'starship3'],
  created: '',
  edited: ''
};

import { createWrapper } from '../test-utils';

const renderWithRouter = (initialUrl = '/?details=1') => {
  const Wrapper = createWrapper(initialUrl);
  return render(
    <Wrapper>
      <Routes>
        <Route path="/" element={<CharacterDetail />} />
      </Routes>
    </Wrapper>
  );
};

describe('CharacterDetail', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing if details param is absent', () => {
    const { container } = renderWithRouter('/');
    expect(container).toBeEmptyDOMElement();
  });

  it('shows loader while fetching data', () => {
    mockFetchCharacterById.mockReturnValue(new Promise(() => {}));
    
    renderWithRouter();
    
    expect(screen.getByText('Character Details')).toBeInTheDocument();
    expect(document.querySelector('.spinner')).toBeInTheDocument();
  });

  it('displays character details after successful fetch', async () => {
    mockFetchCharacterById.mockResolvedValueOnce(mockCharacter);
    
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    });
    
    expect(screen.getByText('172 cm')).toBeInTheDocument();
    expect(screen.getByText('77 kg')).toBeInTheDocument();
    expect(screen.getByText('blond')).toBeInTheDocument();
    expect(screen.getByText('19BBY')).toBeInTheDocument();
    
    // Stats
    expect(screen.getByText('2')).toBeInTheDocument(); // Films
    expect(screen.getByText('1')).toBeInTheDocument(); // Vehicles
    expect(screen.getByText('3')).toBeInTheDocument(); // Starships
  });

  it('displays error message if fetch fails', async () => {
    mockFetchCharacterById.mockRejectedValueOnce(new Error('Failed to load'));
    
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByText('Failed to load')).toBeInTheDocument();
    });
  });

  it('closes detail panel when close button is clicked', async () => {
    mockFetchCharacterById.mockResolvedValueOnce(mockCharacter);
    
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    });
    
    const closeBtn = screen.getByLabelText('Close details');
    fireEvent.click(closeBtn);
    
    // Wait for it to disappear because URL updates and component returns null
    await waitFor(() => {
      expect(screen.queryByText('Character Details')).not.toBeInTheDocument();
    });
  });
});
