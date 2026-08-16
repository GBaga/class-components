'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (newLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className="language-switcher">
      <button
        type="button"
        className={`lang-btn ${locale === 'en' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('en')}
        disabled={isPending || locale === 'en'}
        aria-label="Switch to English"
      >
        🇬🇧 EN
      </button>
      <button
        type="button"
        className={`lang-btn ${locale === 'ka' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('ka')}
        disabled={isPending || locale === 'ka'}
        aria-label="Switch to Georgian"
      >
        🇬🇪 KA
      </button>
    </div>
  );
}
