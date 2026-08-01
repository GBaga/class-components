import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const NotFoundPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="not-found-page">
      <nav className="top-nav">
        <Link to="/?page=1" className="nav-link">&larr; Back to Search</Link>
        <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </nav>
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/?page=1" className="btn home-btn">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
