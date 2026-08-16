import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ka' }];
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('About');

  return (
    <div className="about-page">
      <div className="about-card">
        <h2>{t('pageTitle')}</h2>
        <div className="author-info">
          <div className="author-avatar-wrapper">
            <Image
              src="/favicon.svg"
              alt="Author Avatar Logo"
              width={64}
              height={64}
              priority
            />
          </div>
          <div className="author-details">
            <h3>{t('authorRole')}</h3>
            <p>{t('passion')}</p>
            <p>{t('courseInfo')}</p>
          </div>
        </div>

        <div className="course-link-container">
          <a
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn course-btn"
          >
            {t('visitCourse')}
          </a>
        </div>
      </div>
    </div>
  );
}
