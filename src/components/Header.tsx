import { useState, useEffect } from 'react';
import type { FormEvent, ChangeEvent } from 'react';

interface HeaderProps {
  initialSearchTerm: string;
  onSearch: (searchTerm: string) => void;
}

const Header: React.FC<HeaderProps> = ({ initialSearchTerm, onSearch }) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);

  useEffect(() => {
    setSearchTerm(initialSearchTerm);
  }, [initialSearchTerm]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <header className="header-section">
      <h1 className="header-title">Star Wars Explorer</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Search characters (e.g., Luke, Vader)..."
          value={searchTerm}
          onChange={handleInputChange}
        />
        <button type="submit" className="btn">Search</button>
      </form>
    </header>
  );
};

export default Header;
