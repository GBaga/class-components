'use client';

import { useState, useEffect } from 'react';
import { handleSearchSubmit } from '@/actions/search';
import { useTranslations } from 'next-intl';

interface HeaderProps {
  initialSearchTerm?: string;
}

export default function Header({ initialSearchTerm = '' }: HeaderProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const t = useTranslations('Header');

  useEffect(() => {
    setSearchTerm(initialSearchTerm);
  }, [initialSearchTerm]);

  return (
    <header className="header-section">
      <h1 className="header-title">{t('title')}</h1>
      <form action={handleSearchSubmit} className="search-form">
        <input
          type="text"
          name="query"
          className="search-input"
          placeholder={t('placeholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="btn">
          {t('searchButton')}
        </button>
      </form>
    </header>
  );
}
