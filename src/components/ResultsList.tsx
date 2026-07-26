import type { SWCharacter } from '../types';
import ResultCard from './ResultCard';

interface ResultsListProps {
  results: SWCharacter[];
  onCardClick?: (id: string) => void;
  activeCharacterId?: string | null;
}

const ResultsList: React.FC<ResultsListProps> = ({ results, onCardClick, activeCharacterId }) => {
  if (results.length === 0) {
    return <div className="no-results">No characters found. Try a different search term.</div>;
  }

  return (
    <div className="results-grid">
      {results.map((character) => {
        const idMatch = character.url.match(/\/(\d+)\/$/);
        const id = idMatch ? idMatch[1] : '';
        const isActive = activeCharacterId === id;
        
        return (
          <ResultCard 
            key={character.url} 
            character={character} 
            onClick={onCardClick}
            isActive={isActive}
          />
        );
      })}
    </div>
  );
};

export default ResultsList;
