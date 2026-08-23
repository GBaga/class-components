import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ExplainButton from '@/components/ExplainButton';
import { explainCharacter } from '@/actions/explain';

// Mock the server action
vi.mock('@/actions/explain', () => ({
  explainCharacter: vi.fn(),
}));

// Mock next-intl translations
vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => {
    const translations: Record<string, string> = {
      explainButton: 'Explain with AI',
      loading: 'Loading...',
      regenerate: 'Regenerate',
      retry: 'Retry',
      disclaimer: 'AI Generated',
      errorServer: 'Server Error',
      errorAuth: 'Auth Error',
    };
    return translations[key] || key;
  },
}));

describe('ExplainButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the initial explain button', () => {
    render(<ExplainButton characterId="1" locale="en" />);
    
    const button = screen.getByTestId('ai-explain-trigger');
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Explain with AI');
    expect(button).not.toBeDisabled();
  });

  it('shows loading state and disables button when clicked', async () => {
    // Make the mock promise pending so we can observe the loading state
    let resolvePromise: (value: any) => void;
    (explainCharacter as any).mockImplementation(() => {
      return new Promise((resolve) => {
        resolvePromise = resolve;
      });
    });

    render(<ExplainButton characterId="1" locale="en" />);
    
    const button = screen.getByTestId('ai-explain-trigger');
    fireEvent.click(button);

    // Now it should show loading state
    expect(screen.getByTestId('ai-loading')).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    
    // The button inside the loading div is disabled
    const disabledButton = screen.getAllByTestId('ai-explain-trigger')[0];
    expect(disabledButton).toBeDisabled();
  });

  it('displays explanation text and regenerate button on success', async () => {
    (explainCharacter as any).mockResolvedValue({
      explanation: 'Luke is a Jedi.',
    });

    render(<ExplainButton characterId="1" locale="en" />);
    
    fireEvent.click(screen.getByTestId('ai-explain-trigger'));

    await waitFor(() => {
      expect(screen.getByTestId('ai-result-panel')).toBeInTheDocument();
    });

    expect(screen.getByText('Luke is a Jedi.')).toBeInTheDocument();
    expect(screen.getByText('⚠️ AI Generated')).toBeInTheDocument();
    expect(screen.getByTestId('ai-regenerate-btn')).toBeInTheDocument();
  });

  it('displays error message and retry button on failure', async () => {
    (explainCharacter as any).mockResolvedValue({
      error: 'server_error',
    });

    render(<ExplainButton characterId="1" locale="en" />);
    
    fireEvent.click(screen.getByTestId('ai-explain-trigger'));

    await waitFor(() => {
      expect(screen.getByTestId('ai-error')).toBeInTheDocument();
    });

    expect(screen.getByText('Server Error')).toBeInTheDocument();
    expect(screen.getByTestId('ai-retry-btn')).toBeInTheDocument();
  });

  it('resets state when characterId or locale changes', async () => {
    (explainCharacter as any).mockResolvedValue({
      explanation: 'Luke is a Jedi.',
    });

    const { rerender } = render(<ExplainButton characterId="1" locale="en" />);
    
    fireEvent.click(screen.getByTestId('ai-explain-trigger'));

    await waitFor(() => {
      expect(screen.getByText('Luke is a Jedi.')).toBeInTheDocument();
    });

    // Rerender with different character ID
    rerender(<ExplainButton characterId="2" locale="en" />);

    // Should be back to idle state
    expect(screen.queryByTestId('ai-result-panel')).not.toBeInTheDocument();
    expect(screen.getByTestId('ai-explain-trigger')).toBeInTheDocument();
  });
});
