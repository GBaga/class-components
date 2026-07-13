import type { SWCharacter } from '../types';

interface ResultCardProps {
  character: SWCharacter;
}

const ResultCard: React.FC<ResultCardProps> = ({ character }) => {
  return (
    <div className="result-card">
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
