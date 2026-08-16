'use server';

import { redirect } from 'next/navigation';

export async function handleSearchSubmit(formData: FormData) {
  const query = (formData.get('query') as string) || '';
  const trimmed = query.trim();
  if (trimmed) {
    redirect(`/?query=${encodeURIComponent(trimmed)}&page=1`);
  } else {
    redirect(`/?page=1`);
  }
}
