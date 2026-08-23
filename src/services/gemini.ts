import 'server-only';

import { GoogleGenAI } from '@google/genai';
import type { CharacterContext } from '@/types/ai';
import type { ExplainResult, ExplanationErrorType } from '@/types/ai';
import { buildPrompt } from './promptBuilder';

const MAX_OUTPUT_TOKENS = 512;

function getClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

function getModelName(): string {
  return process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';
}

function mapErrorToType(error: unknown): ExplanationErrorType {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();

    if (message.includes('api key') || message.includes('401') || message.includes('403') || message.includes('authentication') || message.includes('permission')) {
      return 'auth_error';
    }

    if (message.includes('429') || message.includes('rate') || message.includes('quota') || message.includes('resource exhausted')) {
      return 'rate_limited';
    }

    if (message.includes('blocked') || message.includes('safety') || message.includes('filter')) {
      return 'blocked';
    }
  }

  return 'server_error';
}

export async function generateExplanation(
  context: CharacterContext,
  locale: string
): Promise<ExplainResult> {
  const client = getClient();

  if (!client) {
    return { error: 'missing_config' };
  }

  const modelName = getModelName();
  const prompt = buildPrompt(context, locale);

  try {
    const response = await client.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        maxOutputTokens: MAX_OUTPUT_TOKENS,
      },
    });

    const text = response.text?.trim();

    if (!text) {
      return { error: 'empty_response' };
    }

    return { explanation: text };
  } catch (error: unknown) {
    console.error('Gemini API Error:', error);
    const errorType = mapErrorToType(error);
    return { error: errorType };
  }
}
