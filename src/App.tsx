import { useState } from 'react';
import Header from './components/Header';
import ResultsList from './components/ResultsList';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import ErrorBoundary from './components/ErrorBoundary';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useCharacters } from './hooks/useCharacters';
import './styles/index.css';

const App = () => {
  const [searchTerm, setSearchTerm] = useLocalStorage<string>('swapi_search_term', '');
  const [shouldCrash, setShouldCrash] = useState(false);
  const { results, isLoading, apiError } = useCharacters(searchTerm);

  const handleSearch = (newSearchTerm: string) => {
    const trimmedTerm = newSearchTerm.trim();
    if (trimmedTerm !== searchTerm) {
      setSearchTerm(trimmedTerm);
    }
  };

  const simulateCrash = () => {
    setShouldCrash(true);
  };

  if (shouldCrash) {
    throw new Error("Simulated application crash!");
  }

  return (
    <ErrorBoundary>
      <Header 
        initialSearchTerm={searchTerm} 
        onSearch={handleSearch} 
      />
      
      <main className="main-content">
        {isLoading && <Loader />}
        
        {!isLoading && apiError && (
          <ErrorMessage message={apiError} />
        )}
        
        {!isLoading && !apiError && (
          <ResultsList results={results} />
        )}
      </main>
      
      <div className="dev-controls">
        <button className="btn btn-danger" onClick={simulateCrash}>
          Throw Error
        </button>
      </div>
    </ErrorBoundary>
  );
};

export default App;
