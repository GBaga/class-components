import { Component } from 'react';
import Header from './components/Header';
import ResultsList from './components/ResultsList';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import ErrorBoundary from './components/ErrorBoundary';
import { fetchCharacters } from './api/swapi';
import type { SWCharacter } from './types';
import './styles/index.css';

interface AppState {
  searchTerm: string;
  results: SWCharacter[];
  isLoading: boolean;
  apiError: string | null;
  shouldCrash: boolean;
}

class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    
    // Check local storage initially
    const savedSearchTerm = localStorage.getItem('swapi_search_term') || '';

    this.state = {
      searchTerm: savedSearchTerm,
      results: [],
      isLoading: true,
      apiError: null,
      shouldCrash: false
    };
  }

  componentDidMount() {
    // Initial fetch based on saved search term or empty
    this.fetchData(this.state.searchTerm);
  }

  fetchData = async (query: string) => {
    this.setState({ isLoading: true, apiError: null });
    try {
      const data = await fetchCharacters(query);
      this.setState({ results: data.results, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An unknown error occurred';
      this.setState({ apiError: message, isLoading: false, results: [] });
    }
  };

  handleSearch = (newSearchTerm: string) => {
    const trimmedTerm = newSearchTerm.trim();
    
    if (trimmedTerm !== this.state.searchTerm) {
      localStorage.setItem('swapi_search_term', trimmedTerm);
      this.setState({ searchTerm: trimmedTerm });
      this.fetchData(trimmedTerm);
    }
  };

  simulateCrash = () => {
    this.setState({ shouldCrash: true });
  };

  render() {
    if (this.state.shouldCrash) {
      throw new Error("Simulated application crash!");
    }

    return (
      <ErrorBoundary>
        <Header 
          initialSearchTerm={this.state.searchTerm} 
          onSearch={this.handleSearch} 
        />
        
        <main className="main-content">
          {this.state.isLoading && <Loader />}
          
          {!this.state.isLoading && this.state.apiError && (
            <ErrorMessage message={this.state.apiError} />
          )}
          
          {!this.state.isLoading && !this.state.apiError && (
            <ResultsList results={this.state.results} />
          )}
        </main>
        
        <div className="dev-controls">
          <button className="btn btn-danger" onClick={this.simulateCrash}>
            Throw Error
          </button>
        </div>
      </ErrorBoundary>
    );
  }
}

export default App;
