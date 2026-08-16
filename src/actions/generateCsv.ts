'use server';

import type { SWCharacter } from '@/types';

export async function generateCsvAction(items: SWCharacter[]): Promise<string> {
  const headers = [
    'Name',
    'Birth Year',
    'Gender',
    'Height',
    'Mass',
    'Hair Color',
    'Skin Color',
    'Eye Color',
    'URL',
  ];

  const escapeCsv = (value: string) => {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  };

  const rows = items.map((char) => [
    char.name,
    char.birth_year,
    char.gender,
    char.height,
    char.mass,
    char.hair_color,
    char.skin_color,
    char.eye_color,
    char.url,
  ]);

  return [
    headers.map(escapeCsv).join(','),
    ...rows.map((row) => row.map(escapeCsv).join(',')),
  ].join('\n');
}
