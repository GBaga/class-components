import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

vi.mock('../pages/SearchPage', () => ({
  default: () => <div>Search Page Content</div>
}));
vi.mock('../pages/AboutPage', () => ({
  default: () => <div>About Page Content</div>
}));
vi.mock('../pages/NotFoundPage', () => ({
  default: () => <div>Not Found Page Content</div>
}));

describe('App Routing', () => {
  it('renders SearchPage on default route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText('Search Page Content')).toBeInTheDocument();
  });

  it('renders AboutPage on /about route', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText('About Page Content')).toBeInTheDocument();
  });

  it('renders NotFoundPage on unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-route']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText('Not Found Page Content')).toBeInTheDocument();
  });
});
