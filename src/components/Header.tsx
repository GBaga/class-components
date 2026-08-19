import { Component } from 'react';
import type { FormEvent, ChangeEvent } from 'react';

interface HeaderProps {
  initialSearchTerm: string;
  onSearch: (searchTerm: string) => void;
}

interface HeaderState {
  searchTerm: string;
  prevInitialSearchTerm: string;
}

class Header extends Component<HeaderProps, HeaderState> {
  constructor(props: HeaderProps) {
    super(props);
    this.state = {
      searchTerm: props.initialSearchTerm,
      prevInitialSearchTerm: props.initialSearchTerm,
    };
  }

  static getDerivedStateFromProps(nextProps: HeaderProps, prevState: HeaderState) {
    if (nextProps.initialSearchTerm !== prevState.prevInitialSearchTerm) {
      return {
        searchTerm: nextProps.initialSearchTerm,
        prevInitialSearchTerm: nextProps.initialSearchTerm,
      };
    }
    return null;
  }

  handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ searchTerm: e.target.value });
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    this.props.onSearch(this.state.searchTerm);
  };

  render() {
    return (
      <header className="header-section">
        <h1 className="header-title">Star Wars Explorer</h1>
        <form className="search-form" onSubmit={this.handleSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="Search characters (e.g., Luke, Vader)..."
            value={this.state.searchTerm}
            onChange={this.handleInputChange}
          />
          <button type="submit" className="btn">Search</button>
        </form>
      </header>
    );
  }
}

export default Header;
