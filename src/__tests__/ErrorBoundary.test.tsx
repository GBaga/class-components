import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorBoundary from '../components/ErrorBoundary';

// A component that throws an error on demand
let shouldThrow = false;
function ThrowingChild() {
  if (shouldThrow) {
    throw new Error('Test error');
  }
  return <div>Child content</div>;
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    shouldThrow = false;
    // Suppress console.error for expected error boundary logs
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Normal content</div>
      </ErrorBoundary>
    );
    expect(screen.getByText('Normal content')).toBeInTheDocument();
  });

  it('does not display fallback UI when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Normal content</div>
      </ErrorBoundary>
    );
    expect(
      screen.queryByText('Oops! Something went wrong.')
    ).not.toBeInTheDocument();
  });

  it('displays fallback UI when a child component throws an error', () => {
    shouldThrow = true;

    render(
      <ErrorBoundary>
        <ThrowingChild />
      </ErrorBoundary>
    );

    expect(
      screen.getByText('Oops! Something went wrong.')
    ).toBeInTheDocument();
    expect(
      screen.getByText("We're sorry, an application error has occurred.")
    ).toBeInTheDocument();
  });

  it('displays the "Try Again" button when an error occurs', () => {
    shouldThrow = true;

    render(
      <ErrorBoundary>
        <ThrowingChild />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole('button', { name: 'Try Again' })
    ).toBeInTheDocument();
  });

  it('logs the error to console.error', () => {
    shouldThrow = true;

    render(
      <ErrorBoundary>
        <ThrowingChild />
      </ErrorBoundary>
    );

    expect(console.error).toHaveBeenCalled();
  });

  it('recovers and renders children after clicking "Try Again"', async () => {
    const user = userEvent.setup();
    shouldThrow = true;

    render(
      <ErrorBoundary>
        <ThrowingChild />
      </ErrorBoundary>
    );

    expect(
      screen.getByText('Oops! Something went wrong.')
    ).toBeInTheDocument();

    // Stop throwing so recovery works
    shouldThrow = false;

    await user.click(screen.getByRole('button', { name: 'Try Again' }));

    expect(screen.getByText('Child content')).toBeInTheDocument();
    expect(
      screen.queryByText('Oops! Something went wrong.')
    ).not.toBeInTheDocument();
  });

  it('hides children content when error is caught', () => {
    shouldThrow = true;

    render(
      <ErrorBoundary>
        <ThrowingChild />
      </ErrorBoundary>
    );

    expect(screen.queryByText('Child content')).not.toBeInTheDocument();
  });
});
