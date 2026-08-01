import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFoundPage from '../../pages/NotFoundPage';
import { ThemeProvider } from '../../context/ThemeContext';

describe('NotFoundPage', () => {
  it('renders 404 message and home link', () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <NotFoundPage />
        </ThemeProvider>
      </MemoryRouter>
    );
    
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Page Not Found')).toBeInTheDocument();
    expect(screen.getByText('Return to Home')).toHaveAttribute('href', '/?page=1');
  });
});
