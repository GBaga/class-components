import type { SWCharacter } from '../types';

export const downloadCsv = (selectedItems: Map<string, SWCharacter>) => {
  if (selectedItems.size === 0) return;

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

  const rows = Array.from(selectedItems.values()).map((char) => [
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

  const csvContent = [
    headers.map(escapeCsv).join(','),
    ...rows.map((row) => row.map(escapeCsv).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${selectedItems.size}_items.csv`;
  link.click();
  
  URL.revokeObjectURL(url);
};
