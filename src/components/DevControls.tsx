'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function DevControls() {
  const [shouldCrash, setShouldCrash] = useState(false);
  const t = useTranslations('Error');

  if (shouldCrash) {
    throw new Error(t('simulatedCrash'));
  }

  return (
    <div className="dev-controls">
      <button
        type="button"
        className="btn btn-danger"
        onClick={() => setShouldCrash(true)}
      >
        {t('throwError')}
      </button>
    </div>
  );
}
