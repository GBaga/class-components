import React, { useEffect, useState } from 'react';
import { useSearchParams, Outlet, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ResultsList from '../components/ResultsList';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';
import Flyout from '../components/Flyout';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useCharacters } from '../hooks/useCharacters';
import { useTheme } from '../context/ThemeContext';
import { useQueryClient } from '@tanstack/react-query';
import { characterKeys } from '../api/queryKeys';

const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  // Use localStorage for search term
  const [searchTerm, setSearchTerm] = useLocalStorage<string>('swapi_search_term', '');
  
  // Parse page from URL, default to 1
  const pageParam = searchParams.get('page');
  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const detailId = searchParams.get('details');
  
  const [shouldCrash, setShouldCrash] = useState(false);
  const { results, totalCount, isLoading, apiError } = useCharacters(searchTerm, page);
  const { theme, toggleTheme } = useTheme();

  const totalPages = Math.ceil(totalCount / 10);

  // Ensure 'page' is always in URL
  useEffect(() => {
    if (!pageParam) {
      const newParams = new URLSearchParams(searchParams);
      newParams.set('page', '1');
      setSearchParams(newParams, { replace: true });
    }
  }, [pageParam, searchParams, setSearchParams]);

  const handleSearch = (newSearchTerm: string) => {
    const trimmedTerm = newSearchTerm.trim();
    if (trimmedTerm !== searchTerm) {
      setSearchTerm(trimmedTerm);
      
      // Reset to page 1 on new search
      const newParams = new URLSearchParams(searchParams);
      newParams.set('page', '1');
      setSearchParams(newParams);
    }
  };

  const handlePageChange = (newPage: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
  };

  const handleCardClick = (id: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('details', id);
    setSearchParams(newParams);
  };

  const handleMainPanelClick = (e: React.MouseEvent) => {
    // If clicking directly on the main panel (not on a card), close details
    if (e.target === e.currentTarget) {
      if (detailId) {
        const newParams = new URLSearchParams(searchParams);
        newParams.delete('details');
        setSearchParams(newParams);
      }
    }
  };

  const simulateCrash = () => {
    setShouldCrash(true);
  };

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: characterKeys.all });
  };

  if (shouldCrash) {
    throw new Error("Simulated application crash!");
  }

  return (
    <div className="search-page">
      <nav className="top-nav">
        <button onClick={handleRefresh} className="refresh-btn" aria-label="Refresh data">
          🔄 Refresh
        </button>
        <button onClick={() => navigate('/about')} className="nav-link">About</button>
        <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </nav>
      
      <Header 
        initialSearchTerm={searchTerm} 
        onSearch={handleSearch} 
      />
      
      <div className={`split-layout ${detailId ? 'has-detail' : ''}`}>
        <main className="main-content-area" onClick={handleMainPanelClick}>
          {isLoading && <Loader />}
          
          {!isLoading && apiError && (
            <ErrorMessage message={apiError} />
          )}
          
          {!isLoading && !apiError && (
            <>
              <ResultsList 
                results={results} 
                onCardClick={handleCardClick}
                activeCharacterId={detailId}
              />
              
              {results.length > 0 && (
                <Pagination 
                  currentPage={page} 
                  totalPages={totalPages} 
                  onPageChange={handlePageChange} 
                />
              )}
            </>
          )}
        </main>
        
        {/* Render CharacterDetail if route matched via details param */}
        <div className="detail-container">
          <Outlet />
        </div>
      </div>
      
      <div className="dev-controls">
        <button className="btn btn-danger" onClick={simulateCrash}>
          Throw Error
        </button>
      </div>

      <Flyout />
    </div>
  );
};

export default SearchPage;
