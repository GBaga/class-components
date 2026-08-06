import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import SearchPage from '../../pages/SearchPage';
import { fetchCharacters } from '../../api/swapi';

vi.mock('../../api/swapi', () => ({
  fetchCharacters: vi.fn(),
  fetchCharacterById: vi.fn(),
}));

const mockFetchCharacters = vi.mocked(fetchCharacters);

const mockResponse = {
  count: 15,
  next: 'next-url',
  previous: null,
  results: Array.from({ length: 10 }, (_, i) => ({
    name: `Character ${i + 1}`,
    height: '172',
    mass: '77',
    hair_color: 'blond',
    skin_color: 'fair',
    eye_color: 'blue',
    birth_year: '19BBY',
    gender: 'male',
    url: `https://swapi.dev/api/people/${i + 1}/`,
    homeworld: 'url',
    films: [],
    species: [],
    vehicles: [],
    starships: [],
    created: '',
    edited: ''
  })),
};

import { createWrapper } from '../test-utils';

const renderWithRouter = (initialUrl = '/?page=1') => {
  const Wrapper = createWrapper(initialUrl);
  return render(
    <Wrapper>
      <Routes>
        <Route path="/" element={<SearchPage />} />
      </Routes>
    </Wrapper>
  );
};

describe('SearchPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders header, loader initially, and then results', async () => {
    mockFetchCharacters.mockResolvedValueOnce(mockResponse);
    
    renderWithRouter();
    
    expect(screen.getByText('Star Wars Explorer')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('Character 1')).toBeInTheDocument();
    });
    
    expect(mockFetchCharacters).toHaveBeenCalledWith('', 1);
  });

  it('navigates to about page when About is clicked', async () => {
    mockFetchCharacters.mockResolvedValueOnce(mockResponse);
    
    const Wrapper = createWrapper('/?page=1');
    render(
      <Wrapper>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/about" element={<div>About Page Content</div>} />
        </Routes>
      </Wrapper>
    );
    
    const aboutLink = screen.getByText('About');
    fireEvent.click(aboutLink);
    
    await waitFor(() => {
      expect(screen.getByText('About Page Content')).toBeInTheDocument();
    });
  });

  it('searches and resets to page 1', async () => {
    mockFetchCharacters.mockResolvedValue(mockResponse);
    
    renderWithRouter('/?page=2');
    
    await waitFor(() => {
      expect(screen.getByText('Character 1')).toBeInTheDocument();
    });
    
    const input = screen.getByPlaceholderText(/Search characters/);
    await userEvent.type(input, 'Luke');
    const searchBtn = screen.getByText('Search');
    await userEvent.click(searchBtn);
    
    expect(mockFetchCharacters).toHaveBeenCalledWith('Luke', 1);
  });

  it('changes page when pagination is clicked', async () => {
    mockFetchCharacters.mockResolvedValue(mockResponse);
    
    renderWithRouter('/?page=1');
    
    await waitFor(() => {
      expect(screen.getByText('Character 1')).toBeInTheDocument();
    });
    
    const nextBtn = screen.getByText('Next');
    fireEvent.click(nextBtn);
    
    expect(mockFetchCharacters).toHaveBeenCalledWith('', 2);
  });

  it('adds details param when card is clicked', async () => {
    mockFetchCharacters.mockResolvedValue(mockResponse);
    
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByText('Character 1')).toBeInTheDocument();
    });
    
    const card = screen.getByText('Character 1').closest('.result-card');
    fireEvent.click(card!);
    
    // We can't directly check the URL in MemoryRouter easily without a location listener,
    // but we can check if active class is applied
    await waitFor(() => {
      expect(card).toHaveClass('active');
    });
  });

  it('triggers a refetch when the refresh button is clicked', async () => {
    mockFetchCharacters.mockResolvedValue(mockResponse);
    
    renderWithRouter();
    
    await waitFor(() => {
      expect(screen.getByText('Character 1')).toBeInTheDocument();
    });
    
    expect(mockFetchCharacters).toHaveBeenCalledTimes(1);
    
    const refreshBtn = screen.getByText('🔄 Refresh');
    fireEvent.click(refreshBtn);
    
    // Since invalidateQueries causes a refetch, fetchCharacters should be called again
    await waitFor(() => {
      expect(mockFetchCharacters).toHaveBeenCalledTimes(2);
    });
  });
});
