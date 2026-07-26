import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchCharacterById } from '../api/swapi';
import type { SWCharacter } from '../types';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

const CharacterDetail: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const detailId = searchParams.get('details');
  
  const [character, setCharacter] = useState<SWCharacter | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!detailId) return;

    let isMounted = true;
    setIsLoading(true);
    setError(null);

    const loadDetail = async () => {
      try {
        const data = await fetchCharacterById(detailId);
        if (isMounted) {
          setCharacter(data);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Error loading details');
          setIsLoading(false);
        }
      }
    };

    loadDetail();

    return () => {
      isMounted = false;
    };
  }, [detailId]);

  const handleClose = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('details');
    setSearchParams(newParams);
  };

  if (!detailId) return null;

  return (
    <div className="character-detail-panel">
      <div className="detail-header">
        <h2>Character Details</h2>
        <button className="close-btn" onClick={handleClose} aria-label="Close details">&times;</button>
      </div>

      {isLoading && <Loader />}
      {!isLoading && error && <ErrorMessage message={error} />}
      
      {!isLoading && character && (
        <div className="detail-content">
          <h3 className="detail-title">{character.name}</h3>
          
          <div className="detail-grid">
            <div className="detail-group">
              <h4>Physical Characteristics</h4>
              <p><span>Height:</span> {character.height} cm</p>
              <p><span>Mass:</span> {character.mass} kg</p>
              <p><span>Hair Color:</span> {character.hair_color}</p>
              <p><span>Skin Color:</span> {character.skin_color}</p>
              <p><span>Eye Color:</span> {character.eye_color}</p>
            </div>
            
            <div className="detail-group">
              <h4>Biographical Data</h4>
              <p><span>Birth Year:</span> {character.birth_year}</p>
              <p><span>Gender:</span> {character.gender}</p>
            </div>
          </div>
          
          <div className="detail-stats">
            <div className="stat-badge">
              <span className="stat-num">{character.films.length}</span>
              <span className="stat-label">Films</span>
            </div>
            <div className="stat-badge">
              <span className="stat-num">{character.vehicles.length}</span>
              <span className="stat-label">Vehicles</span>
            </div>
            <div className="stat-badge">
              <span className="stat-num">{character.starships.length}</span>
              <span className="stat-label">Starships</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CharacterDetail;
