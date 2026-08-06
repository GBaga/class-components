import { Component } from 'react';
import type { SWCharacter } from '../types';
import ResultCard from './ResultCard';

interface ResultsListProps {
  results: SWCharacter[];
}

class ResultsList extends Component<ResultsListProps> {
  render() {
    const { results } = this.props;

    if (results.length === 0) {
      return <div className="no-results">No characters found. Try a different search term.</div>;
    }

    return (
      <div className="results-grid">
        {results.map((character) => (
          <ResultCard key={character.url} character={character} />
        ))}
      </div>
    );
  }
}

export default ResultsList;
