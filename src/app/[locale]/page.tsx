import { fetchCharacters } from '@/api/swapi';
import type { SWCharacter } from '@/types';
import Header from '@/components/Header';
import ResultsList from '@/components/ResultsList';
import Pagination from '@/components/Pagination';
import CharacterDetail from '@/components/CharacterDetail';
import DevControls from '@/components/DevControls';
import Flyout from '@/components/Flyout';
import { setRequestLocale } from 'next-intl/server';

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ query?: string; page?: string; details?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const { query = '', page: pageParam = '1', details = '' } = await searchParams;
  const page = parseInt(pageParam, 10) || 1;

  let results: SWCharacter[] = [];
  let totalCount = 0;
  let apiError: string | null = null;

  try {
    const data = await fetchCharacters(query, page);
    results = data.results;
    totalCount = data.count;
  } catch (err) {
    apiError = err instanceof Error ? err.message : 'API Error';
  }

  const totalPages = Math.ceil(totalCount / 10);

  return (
    <div className="search-page">
      <Header initialSearchTerm={query} />

      <div className={`split-layout ${details ? 'has-detail' : ''}`}>
        <main className="main-content-area">
          {apiError && <div className="error-message">{apiError}</div>}

          {!apiError && (
            <>
              <ResultsList
                results={results}
                activeCharacterId={details || null}
              />

              {results.length > 0 && (
                <Pagination currentPage={page} totalPages={totalPages} />
              )}
            </>
          )}
        </main>

        <div className="detail-container">
          {details && <CharacterDetail id={details} />}
        </div>
      </div>

      <DevControls />
      <Flyout />
    </div>
  );
}
