'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  const t = useTranslations('Pagination');
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const createPageQuery = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    return `/?${params.toString()}`;
  };

  return (
    <div className="pagination">
      {currentPage > 1 ? (
        <Link href={createPageQuery(currentPage - 1)} className="page-btn">
          {t('previous')}
        </Link>
      ) : (
        <button type="button" className="page-btn" disabled>
          {t('previous')}
        </button>
      )}

      <div className="page-numbers">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Link
            key={page}
            href={createPageQuery(page)}
            className={`page-pill ${currentPage === page ? 'active' : ''}`}
          >
            {page}
          </Link>
        ))}
      </div>

      {currentPage < totalPages ? (
        <Link href={createPageQuery(currentPage + 1)} className="page-btn">
          {t('next')}
        </Link>
      ) : (
        <button type="button" className="page-btn" disabled>
          {t('next')}
        </button>
      )}
    </div>
  );
}
