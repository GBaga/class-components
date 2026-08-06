import { Component } from 'react';
import type { SWCharacter } from '../types';

interface ResultCardProps {
  character: SWCharacter;
}

class ResultCard extends Component<ResultCardProps> {
  render() {
    const { character } = this.props;
    
    return (
      <div className="result-card">
        <h3>{character.name}</h3>
        <div className="result-card-details">
          <div className="detail-row description-row">
            <span className="detail-label">Description: </span>
            <span className="detail-value">
              A {character.gender} character born in {character.birth_year}, 
              with a height of {character.height} cm and mass of {character.mass} kg.
            </span>
          </div>
        </div>
      </div>
    );
  }
}

export default ResultCard;
