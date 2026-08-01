import type { SWCharacter } from '../types';
import { useSelectedItemsStore } from '../store/selectedItemsStore';

interface ResultCardProps {
  character: SWCharacter;
  onClick?: (id: string) => void;
  isActive?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ character, onClick, isActive = false }) => {
  const { toggleItem, isSelected } = useSelectedItemsStore();
  const selected = isSelected(character.url);

  // Extract ID from url (e.g., "https://swapi.dev/api/people/1/" -> "1")
  const idMatch = character.url.match(/\/(\d+)\/$/);
  const id = idMatch ? idMatch[1] : '';

  return (
    <div 
      className={`result-card ${isActive ? 'active' : ''} ${selected ? 'selected' : ''} ${onClick ? 'clickable' : ''}`}
      onClick={() => onClick && id && onClick(id)}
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
          aria-label={`Select ${character.name}`}
        />
      </div>
      <div className="result-card-details">
        <div className="detail-row">
          <span className="detail-label">Birth Year:</span>
          <span className="detail-value">{character.birth_year}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Gender:</span>
          <span className="detail-value">{character.gender}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Height:</span>
          <span className="detail-value">{character.height} cm</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Mass:</span>
          <span className="detail-value">{character.mass} kg</span>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
