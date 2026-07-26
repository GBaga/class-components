import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AboutPage from '../../pages/AboutPage';

describe('AboutPage', () => {
  it('renders author info and course link', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    );
    
    expect(screen.getByText('About the Author')).toBeInTheDocument();
    expect(screen.getByText('Student Developer')).toBeInTheDocument();
    expect(screen.getByText('Visit RS School React Course')).toHaveAttribute('href', 'https://rs.school/courses/reactjs');
    expect(screen.getByText('← Back to Search')).toHaveAttribute('href', '/?page=1');
  });
});
