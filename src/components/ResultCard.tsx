'use client';

import type { SWCharacter } from '@/types';
import { useSelectedItemsStore } from '@/store/selectedItemsStore';
import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';

interface ResultCardProps {
  character: SWCharacter;
  isActive?: boolean;
}

export default function ResultCard({ character, isActive = false }: ResultCardProps) {
  const { toggleItem, isSelected } = useSelectedItemsStore();
  const selected = isSelected(character.url);
  const t = useTranslations('CharacterCard');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const idMatch = character.url.match(/\/(\d+)\/$/);
  const id = idMatch ? idMatch[1] : '';

  const handleCardClick = () => {
    if (!id) return;
    const params = new URLSearchParams(searchParams.toString());
    if (params.get('details') === id) {
      params.delete('details');
    } else {
      params.set('details', id);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div
      className={`result-card ${isActive ? 'active' : ''} ${selected ? 'selected' : ''} clickable`}
      onClick={handleCardClick}
      data-testid="result-card"
    >
      <div className="card-header-row">
        <h3>{character.name}</h3>
        <input
          type="checkbox"
          className="card-checkbox"
          checked={selected}
          onChange={() => toggleItem(character)}
          onClick={(e) => e.stopPropagation()}
          aria-label={t('select', { name: character.name })}
        />
      </div>
      <div className="result-card-details">
        <div className="detail-row">
          <span className="detail-label">{t('birthYear')}:</span>
          <span className="detail-value">{character.birth_year}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">{t('gender')}:</span>
          <span className="detail-value">{character.gender}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">{t('height')}:</span>
          <span className="detail-value">{character.height} cm</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">{t('mass')}:</span>
          <span className="detail-value">{character.mass} kg</span>
        </div>
      </div>
    </div>
  );
}
