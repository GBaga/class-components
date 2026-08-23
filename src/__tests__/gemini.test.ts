import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { CharacterContext } from '@/types/ai';

vi.mock('server-only', () => ({}));

const mockGenerateContent = vi.fn();

vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class {
      models = {
        generateContent: mockGenerateContent,
      };
    },
  };
});

// Mock environment variables
const originalEnv = process.env;

// Need to import dynamically after mocks
const { generateExplanation } = await import('@/services/gemini');

const mockContext: CharacterContext = {
  name: 'Luke Skywalker',
  height: '172',
  mass: '77',
  hairColor: 'blond',
  skinColor: 'fair',
  eyeColor: 'blue',
  birthYear: '19BBY',
  gender: 'male',
  filmsCount: 3,
  vehiclesCount: 1,
  starshipsCount: 2,
};

describe('generateExplanation', () => {
  beforeEach(() => {
    vi.resetModules();
    mockGenerateContent.mockReset();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('should return success with explanation when SDK succeeds', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    
    mockGenerateContent.mockResolvedValueOnce({
      text: 'A great explanation.',
    });

    const result = await generateExplanation(mockContext, 'en');

    expect(result.error).toBeUndefined();
    expect(result.explanation).toBe('A great explanation.');
    expect(mockGenerateContent).toHaveBeenCalledTimes(1);
  });

  it('should return missing_config when API key is absent', async () => {
    delete process.env.GEMINI_API_KEY;

    const result = await generateExplanation(mockContext, 'en');

    expect(result.explanation).toBeUndefined();
    expect(result.error).toBe('missing_config');
    expect(mockGenerateContent).not.toHaveBeenCalled();
  });

  it('should return empty_response when SDK returns empty text', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    
    mockGenerateContent.mockResolvedValueOnce({
      text: '   ',
    });

    const result = await generateExplanation(mockContext, 'en');

    expect(result.explanation).toBeUndefined();
    expect(result.error).toBe('empty_response');
  });

  it('should return auth_error on 403 API keys error', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    
    mockGenerateContent.mockRejectedValueOnce(new Error('API key not valid. Please pass a valid API key. (403)'));

    const result = await generateExplanation(mockContext, 'en');

    expect(result.explanation).toBeUndefined();
    expect(result.error).toBe('auth_error');
  });

  it('should return rate_limited on 429 quota error', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    
    mockGenerateContent.mockRejectedValueOnce(new Error('Resource has been exhausted (e.g. check quota). (429)'));

    const result = await generateExplanation(mockContext, 'en');

    expect(result.explanation).toBeUndefined();
    expect(result.error).toBe('rate_limited');
  });

  it('should return blocked on safety block', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    
    mockGenerateContent.mockRejectedValueOnce(new Error('Candidate was blocked due to safety settings.'));

    const result = await generateExplanation(mockContext, 'en');

    expect(result.explanation).toBeUndefined();
    expect(result.error).toBe('blocked');
  });

  it('should return server_error on unknown failure', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    
    mockGenerateContent.mockRejectedValueOnce(new Error('Internal server error (500)'));

    const result = await generateExplanation(mockContext, 'en');

    expect(result.explanation).toBeUndefined();
    expect(result.error).toBe('server_error');
  });
});
