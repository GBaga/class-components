import type { SWCharacter } from '@/types';
import ResultCard from './ResultCard';

interface ResultsListProps {
  results: SWCharacter[];
  activeCharacterId?: string | null;
}

export default function ResultsList({ results, activeCharacterId }: ResultsListProps) {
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
            isActive={isActive}
          />
        );
      })}
    </div>
  );
}
