import React from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import { removeFromHistory, clearHistory } from '../../store/slices/searchSlice';

export const SearchHistory: React.FC = () => {
  const dispatch = useAppDispatch();
  const { history } = useAppSelector(state => state.search);

  const handleRemove = (query: string) => {
    dispatch(removeFromHistory(query));
  };

  const handleClearAll = () => {
    dispatch(clearHistory());
  };

  if (history.length === 0) {
    return (
      <div className="search-history">
        <h3 className="search-history__title">Search History</h3>
        <p className="search-history__empty">No recent searches</p>
      </div>
    );
  }

  return (
    <div className="search-history">
      <div className="search-history__header">
        <h3 className="search-history__title">Recent Searches</h3>
        <button
          type="button"
          className="search-history__clear"
          onClick={handleClearAll}
        >
          Clear All
        </button>
      </div>
      
      <ul className="search-history__list">
        {history.map((query) => (
          <li key={query} className="search-history__item">
            <Link
              to={`/jobs/search?query=${encodeURIComponent(query)}`}
              className="search-history__link"
            >
              <div className="search-history__icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
              </div>
              <span className="search-history__query">{query}</span>
            </Link>
            
            <button
              type="button"
              className="search-history__remove"
              onClick={() => handleRemove(query)}
              aria-label={`Remove ${query} from history`}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};