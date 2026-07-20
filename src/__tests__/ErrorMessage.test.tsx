import { render, screen } from '@testing-library/react';
import ErrorMessage from '../components/ErrorMessage';

describe('ErrorMessage', () => {
  it('renders the error message text', () => {
    render(<ErrorMessage message="Something went wrong" />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders different error messages based on props', () => {
    const { rerender } = render(<ErrorMessage message="Error A" />);
    expect(screen.getByText('Error A')).toBeInTheDocument();

    rerender(<ErrorMessage message="Error B" />);
    expect(screen.getByText('Error B')).toBeInTheDocument();
  });

  it('renders within a container with error-message class', () => {
    const { container } = render(<ErrorMessage message="test error" />);
    const errorDiv = container.querySelector('.error-message');
    expect(errorDiv).toBeInTheDocument();
  });
});
