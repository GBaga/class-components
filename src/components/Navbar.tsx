'use client';

import { Link } from '@/i18n/navigation';
import { useTheme } from '@/context/ThemeContext';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslations } from 'next-intl';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations('Nav');

  return (
    <nav className="top-nav">
      <div className="nav-links">
        <Link href="/" className="nav-link">
          {t('home')}
        </Link>
        <Link href="/about" className="nav-link">
          {t('about')}
        </Link>
      </div>
      <div className="nav-controls">
        <LanguageSwitcher />
        <button
          type="button"
          onClick={toggleTheme}
          className="theme-toggle-btn"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}
