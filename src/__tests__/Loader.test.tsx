import { render } from '@testing-library/react';
import Loader from '../components/Loader';

describe('Loader', () => {
  it('renders the loader container', () => {
    const { container } = render(<Loader />);
    const loaderContainer = container.querySelector('.loader-container');
    expect(loaderContainer).toBeInTheDocument();
  });

  it('renders the spinner element', () => {
    const { container } = render(<Loader />);
    const spinner = container.querySelector('.spinner');
    expect(spinner).toBeInTheDocument();
  });
});
