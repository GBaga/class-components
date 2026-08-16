'use client';

import { useSelectedItemsStore } from '@/store/selectedItemsStore';
import { useTranslations } from 'next-intl';

export default function Flyout() {
  const { selectedItems, unselectAll } = useSelectedItemsStore();
  const t = useTranslations('Flyout');
  const count = selectedItems.size;

  if (count === 0) {
    return null;
  }

  const handleDownload = async () => {
    try {
      const itemsArray = Array.from(selectedItems.values());
      const response = await fetch('/api/csv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items: itemsArray }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate CSV on server');
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${count}_items.csv`;
      link.click();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('CSV download error:', error);
    }
  };

  return (
    <div className="flyout" data-testid="flyout">
      <div className="flyout-content">
        <span className="flyout-count">
          {t('itemsSelected', { count })}
        </span>
        <div className="flyout-actions">
          <button
            type="button"
            className="btn flyout-btn secondary"
            onClick={unselectAll}
          >
            {t('unselectAll')}
          </button>
          <button
            type="button"
            className="btn flyout-btn primary"
            onClick={handleDownload}
          >
            {t('download')}
          </button>
        </div>
      </div>
    </div>
  );
}
