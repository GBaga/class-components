import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const AboutPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="about-page">
      <nav className="top-nav">
        <Link to="/?page=1" className="nav-link">&larr; Back to Search</Link>
        <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </nav>
      
      <div className="about-card">
        <h2>About the Author</h2>
        <div className="author-info">
          <div className="author-avatar">👨‍💻</div>
          <div className="author-details">
            <h3>Student Developer</h3>
            <p>Passionate about React and modern web development.</p>
            <p>Building this project as part of the RS School React Course.</p>
          </div>
        </div>
        
        <div className="course-link-container">
          <a 
            href="https://rs.school/courses/reactjs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn course-btn"
          >
            Visit RS School React Course
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
