import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFoundPage() {
  const t = useTranslations('NotFound');

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">{t('code')}</h1>
        <h2>{t('title')}</h2>
        <p>{t('message')}</p>
        <Link href="/" className="btn home-btn">
          {t('returnHome')}
        </Link>
      </div>
    </div>
  );
}
