import { fetchCharacterById } from '@/api/swapi';
import { getTranslations, getLocale } from 'next-intl/server';
import CloseDetailButton from './CloseDetailButton';
import ExplainButton from './ExplainButton';

interface CharacterDetailProps {
  id: string;
}

export default async function CharacterDetail({ id }: CharacterDetailProps) {
  const t = await getTranslations('CharacterDetail');
  const locale = await getLocale();
  let character = null;
  let error = null;

  try {
    character = await fetchCharacterById(id);
  } catch (err) {
    error = err instanceof Error ? err.message : 'Error fetching character';
  }

  return (
    <div className="character-detail-panel">
      <div className="detail-header">
        <h2>{t('title')}</h2>
        <CloseDetailButton />
      </div>

      {error && <div className="error-message">{error}</div>}

      {character && (
        <div className="detail-content">
          <h3 className="detail-title">{character.name}</h3>

          <div className="detail-grid">
            <div className="detail-group">
              <h4>{t('physicalChars')}</h4>
              <p><span>{t('height')}:</span> {character.height} cm</p>
              <p><span>{t('mass')}:</span> {character.mass} kg</p>
              <p><span>{t('hairColor')}:</span> {character.hair_color}</p>
              <p><span>{t('skinColor')}:</span> {character.skin_color}</p>
              <p><span>{t('eyeColor')}:</span> {character.eye_color}</p>
            </div>

            <div className="detail-group">
              <h4>{t('biographicalData')}</h4>
              <p><span>{t('birthYear')}:</span> {character.birth_year}</p>
              <p><span>{t('gender')}:</span> {character.gender}</p>
            </div>
          </div>

          <div className="detail-stats">
            <div className="stat-badge">
              <span className="stat-num">{character.films.length}</span>
              <span className="stat-label">{t('films')}</span>
            </div>
            <div className="stat-badge">
              <span className="stat-num">{character.vehicles.length}</span>
              <span className="stat-label">{t('vehicles')}</span>
            </div>
            <div className="stat-badge">
              <span className="stat-num">{character.starships.length}</span>
              <span className="stat-label">{t('starships')}</span>
            </div>
          </div>

          <ExplainButton characterId={id} locale={locale} />
        </div>
      )}
    </div>
  );
}
