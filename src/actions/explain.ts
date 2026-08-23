'use server';

import { fetchCharacterById } from '@/api/swapi';
import { buildCharacterContext, validateContextSize } from '@/services/promptBuilder';
import { generateExplanation } from '@/services/gemini';
import type { ExplainResult } from '@/types/ai';

const VALID_LOCALES = ['en', 'ka'];

export async function explainCharacter(
  characterId: string,
  locale: string
): Promise<ExplainResult> {
  if (!/^\d+$/.test(characterId)) {
    return { error: 'server_error' };
  }

  const safeLocale = VALID_LOCALES.includes(locale) ? locale : 'en';

  try {
    const character = await fetchCharacterById(characterId);
    const context = buildCharacterContext(character);

    if (!validateContextSize(context)) {
      return { error: 'server_error' };
    }

    return await generateExplanation(context, safeLocale);
  } catch (error) {
    console.error('Server Action Error (explainCharacter):', error);
    return { error: 'server_error' };
  }
}
