import type { SWCharacter } from '../types';

interface ResultCardProps {
  character: SWCharacter;
  onClick?: (id: string) => void;
  isActive?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ character, onClick, isActive = false }) => {
  // Extract ID from url (e.g., "https://swapi.dev/api/people/1/" -> "1")
  const idMatch = character.url.match(/\/(\d+)\/$/);
  const id = idMatch ? idMatch[1] : '';

  return (
    <div 
      className={`result-card ${isActive ? 'active' : ''} ${onClick ? 'clickable' : ''}`}
      onClick={() => onClick && id && onClick(id)}
    >
      <h3>{character.name}</h3>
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
