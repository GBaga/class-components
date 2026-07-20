import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from '../components/Header';

describe('Header', () => {
  const mockOnSearch = vi.fn();

  beforeEach(() => {
    mockOnSearch.mockClear();
  });

  describe('Rendering', () => {
    it('renders the title "Star Wars Explorer"', () => {
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);
      expect(screen.getByText('Star Wars Explorer')).toBeInTheDocument();
    });

    it('renders the search input', () => {
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);
      expect(
        screen.getByPlaceholderText('Search characters (e.g., Luke, Vader)...')
      ).toBeInTheDocument();
    });

    it('renders the search button', () => {
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);
      expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
    });

    it('shows empty input when initialSearchTerm is empty', () => {
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);
      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      expect(input).toHaveValue('');
    });

    it('displays the initial search term in the input', () => {
      render(<Header initialSearchTerm="Luke" onSearch={mockOnSearch} />);
      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      expect(input).toHaveValue('Luke');
    });
  });

  describe('User Interactions', () => {
    it('updates input value when user types', async () => {
      const user = userEvent.setup();
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.type(input, 'Vader');

      expect(input).toHaveValue('Vader');
    });

    it('calls onSearch with the input value when form is submitted', async () => {
      const user = userEvent.setup();
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.type(input, 'Yoda');
      await user.click(screen.getByRole('button', { name: 'Search' }));

      expect(mockOnSearch).toHaveBeenCalledWith('Yoda');
    });

    it('calls onSearch when form is submitted by pressing Enter', async () => {
      const user = userEvent.setup();
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.type(input, 'Han{Enter}');

      expect(mockOnSearch).toHaveBeenCalledWith('Han');
    });

    it('calls onSearch with empty string when submitted without typing', async () => {
      const user = userEvent.setup();
      render(<Header initialSearchTerm="" onSearch={mockOnSearch} />);

      await user.click(screen.getByRole('button', { name: 'Search' }));

      expect(mockOnSearch).toHaveBeenCalledWith('');
    });
  });

  describe('Prop Updates', () => {
    it('updates input value when initialSearchTerm prop changes', () => {
      const { rerender } = render(
        <Header initialSearchTerm="Luke" onSearch={mockOnSearch} />
      );
      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      expect(input).toHaveValue('Luke');

      rerender(<Header initialSearchTerm="Vader" onSearch={mockOnSearch} />);
      expect(input).toHaveValue('Vader');
    });

    it('preserves user-typed value when prop does not change', async () => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Header initialSearchTerm="Luke" onSearch={mockOnSearch} />
      );

      const input = screen.getByPlaceholderText(
        'Search characters (e.g., Luke, Vader)...'
      );
      await user.clear(input);
      await user.type(input, 'Yoda');
      expect(input).toHaveValue('Yoda');

      // Re-render with same prop should not overwrite user input
      rerender(<Header initialSearchTerm="Luke" onSearch={mockOnSearch} />);
      expect(input).toHaveValue('Yoda');
    });
  });
});
