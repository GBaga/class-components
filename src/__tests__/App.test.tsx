import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import ErrorBoundary from '../components/ErrorBoundary';
import { fetchCharacters } from '../api/swapi';
import type { SWApiResponse } from '../types';

// Mock the entire API module
vi.mock('../api/swapi', () => ({
  fetchCharacters: vi.fn(),
}));

const mockedFetchCharacters = vi.mocked(fetchCharacters);

const mockSuccessResponse: SWApiResponse = {
  count: 2,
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
    },
    {
      name: 'Leia Organa',
      height: '150',
      mass: '49',
      hair_color: 'brown',
      skin_color: 'light',
      eye_color: 'brown',
      birth_year: '19BBY',
      gender: 'female',
      url: 'https://swapi.dev/api/people/5/',
    },
  ],
};

const mockEmptyResponse: SWApiResponse = {
  count: 0,
  next: null,
  previous: null,
  results: [],
};

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    // Suppress console.error for ErrorBoundary tests
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Initial Data Load', () => {
    it('makes an API call on mount with empty search term when localStorage is empty', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      await waitFor(() => {
        expect(mockedFetchCharacters).toHaveBeenCalledWith('');
      });
    });

    it('makes an API call with saved search term from localStorage on mount', async () => {
      localStorage.setItem('swapi_search_term', 'Luke');
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      await waitFor(() => {
        expect(mockedFetchCharacters).toHaveBeenCalledWith('Luke');
      });
    });

    it('reads the correct key from localStorage on mount', async () => {
      const getItemSpy = vi.spyOn(localStorage, 'getItem');
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      expect(getItemSpy).toHaveBeenCalledWith('swapi_search_term');
    });
  });

  describe('Loading State', () => {
    it('shows loader while fetching data', () => {
      // Never resolve to keep loading state
      mockedFetchCharacters.mockReturnValueOnce(new Promise(() => {}));

      const { container } = render(<App />);
      const spinner = container.querySelector('.spinner');
      expect(spinner).toBeInTheDocument();
    });

    it('hides loader after data is loaded', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      const { container } = render(<App />);

      await waitFor(() => {
        const spinner = container.querySelector('.spinner');
        expect(spinner).not.toBeInTheDocument();
      });
    });
  });

  describe('Search Results Display', () => {
    it('renders character cards after successful API call', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
        expect(screen.getByText('Leia Organa')).toBeInTheDocument();
      });
    });

    it('shows "no results" message when API returns empty results', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockEmptyResponse);

      render(<App />);

      await waitFor(() => {
        expect(
          screen.getByText(
            'No characters found. Try a different search term.'
          )
        ).toBeInTheDocument();
      });
    });
  });

  describe('Error Handling', () => {
    it('displays error message when API call fails', async () => {
      mockedFetchCharacters.mockRejectedValueOnce(
        new Error('API error: 500 Internal Server Error')
      );

      render(<App />);

      await waitFor(() => {
        expect(
          screen.getByText('API error: 500 Internal Server Error')
        ).toBeInTheDocument();
      });
    });

    it('displays error message for unknown errors', async () => {
      mockedFetchCharacters.mockRejectedValueOnce('string error');

      render(<App />);

      await waitFor(() => {
        expect(
          screen.getByText('An unknown error occurred')
        ).toBeInTheDocument();
      });
    });

    it('clears previous results when API call fails', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      });

      // Now simulate a failed search
      mockedFetchCharacters.mockRejectedValueOnce(
        new Error('Network failure')
      );

      const user = userEvent.setup();
      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.clear(input);
      await user.type(input, 'zzzzz');
      await user.click(screen.getByRole('button', { name: 'Search' }));

      await waitFor(() => {
        expect(screen.getByText('Network failure')).toBeInTheDocument();
        expect(
          screen.queryByText('Luke Skywalker')
        ).not.toBeInTheDocument();
      });
    });
  });

  describe('Search Functionality', () => {
    it('calls API with the search term when user searches', async () => {
      mockedFetchCharacters.mockResolvedValue(mockSuccessResponse);

      const user = userEvent.setup();
      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      });

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.type(input, 'Vader');
      await user.click(screen.getByRole('button', { name: 'Search' }));

      await waitFor(() => {
        expect(mockedFetchCharacters).toHaveBeenCalledWith('Vader');
      });
    });

    it('trims whitespace from search term before making API call', async () => {
      mockedFetchCharacters.mockResolvedValue(mockSuccessResponse);

      const user = userEvent.setup();
      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      });

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.type(input, '  Yoda  ');
      await user.click(screen.getByRole('button', { name: 'Search' }));

      await waitFor(() => {
        expect(mockedFetchCharacters).toHaveBeenCalledWith('Yoda');
      });
    });

    it('does not call API again when the same trimmed term is submitted', async () => {
      mockedFetchCharacters.mockResolvedValue(mockSuccessResponse);

      const user = userEvent.setup();
      render(<App />);

      await waitFor(() => {
        expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);
      });

      // The initial search term is '' (empty). Submit empty again.
      await user.click(screen.getByRole('button', { name: 'Search' }));

      // Should still be 1 call total - no new API call
      expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);
    });
  });

  describe('LocalStorage Integration', () => {
    it('saves search term to localStorage when user searches', async () => {
      mockedFetchCharacters.mockResolvedValue(mockSuccessResponse);
      const setItemSpy = vi.spyOn(localStorage, 'setItem');

      const user = userEvent.setup();
      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      });

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.type(input, 'Vader');
      await user.click(screen.getByRole('button', { name: 'Search' }));

      expect(setItemSpy).toHaveBeenCalledWith('swapi_search_term', 'Vader');
    });

    it('saves trimmed search term to localStorage', async () => {
      mockedFetchCharacters.mockResolvedValue(mockSuccessResponse);
      const setItemSpy = vi.spyOn(localStorage, 'setItem');

      const user = userEvent.setup();
      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      });

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.type(input, '  Han Solo  ');
      await user.click(screen.getByRole('button', { name: 'Search' }));

      expect(setItemSpy).toHaveBeenCalledWith(
        'swapi_search_term',
        'Han Solo'
      );
    });

    it('does not write to localStorage when the same term is submitted', async () => {
      mockedFetchCharacters.mockResolvedValue(mockSuccessResponse);
      const setItemSpy = vi.spyOn(localStorage, 'setItem');

      const user = userEvent.setup();
      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      });

      // Submit empty (same as initial state)
      await user.click(screen.getByRole('button', { name: 'Search' }));

      expect(setItemSpy).not.toHaveBeenCalled();
    });

    it('uses saved localStorage value in the search input on mount', async () => {
      localStorage.setItem('swapi_search_term', 'Leia');
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      expect(input).toHaveValue('Leia');
    });

    it('shows empty input when localStorage has no saved value', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      expect(input).toHaveValue('');
    });
  });

  describe('Error Boundary Integration', () => {
    it('renders the "Throw Error" button', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      await waitFor(() => {
        expect(
          screen.getByRole('button', { name: 'Throw Error' })
        ).toBeInTheDocument();
      });
    });

    it('shows error boundary fallback when "Throw Error" button is clicked', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      const user = userEvent.setup();
      render(
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      );

      await waitFor(() => {
        expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      });

      await user.click(
        screen.getByRole('button', { name: 'Throw Error' })
      );

      expect(
        screen.getByText('Oops! Something went wrong.')
      ).toBeInTheDocument();
    });
  });

  describe('Layout Structure', () => {
    it('renders the header section', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      render(<App />);

      expect(screen.getByText('Star Wars Explorer')).toBeInTheDocument();
    });

    it('renders the main content area', async () => {
      mockedFetchCharacters.mockResolvedValueOnce(mockSuccessResponse);

      const { container } = render(<App />);

      await waitFor(() => {
        const main = container.querySelector('.main-content');
        expect(main).toBeInTheDocument();
      });
    });
  });
});
