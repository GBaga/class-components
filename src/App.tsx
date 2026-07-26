import { Routes, Route } from 'react-router-dom';
import SearchPage from './pages/SearchPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import CharacterDetail from './components/CharacterDetail';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/index.css';

const App = () => {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<SearchPage />}>
          {/* Outlet matched here when details param is present in the url */}
          <Route path="" element={<CharacterDetail />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
};

export default App;
