'use client';

import { useRouter, usePathname } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function CloseDetailButton() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = useTranslations('CharacterDetail');

  const handleClose = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('details');
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <button
      type="button"
      className="close-btn"
      onClick={handleClose}
      aria-label={t('close')}
    >
      &times;
    </button>
  );
}
