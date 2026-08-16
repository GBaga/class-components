import { NextRequest, NextResponse } from 'next/server';
import type { SWCharacter } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items } = body as { items: SWCharacter[] };

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'No items selected' }, { status: 400 });
    }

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

    const csvContent = [
      headers.map(escapeCsv).join(','),
      ...rows.map((row) => row.map(escapeCsv).join(',')),
    ].join('\n');

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${items.length}_items.csv"`,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to generate CSV' }, { status: 500 });
  }
}
