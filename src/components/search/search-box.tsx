import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import { useDebounce } from '../../hooks/useDebounce';
import {
  setQuery,
  clearQuery,
  setShowSuggestions,
  fetchSearchSuggestions,
  addToHistory,
} from '../../store/slices/searchSlice';

export const SearchBox: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isSearchPage = location.pathname === '/jobs/search';

  //store search query and disable the button while loading results
  const { query, loading } = useAppSelector(
    (state) => state.search
  );

  const [inputValue, setInputValue] = useState(query);
  
  const debouncedQuery = useDebounce(inputValue, 300);

  useEffect(() => {
    if (debouncedQuery && debouncedQuery.length >= 3) {
      dispatch(setQuery(debouncedQuery));
      dispatch(fetchSearchSuggestions(debouncedQuery));
    } else if (debouncedQuery.length === 0) {
      dispatch(clearQuery());
    }
  }, [debouncedQuery, dispatch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        dispatch(setShowSuggestions(false));
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dispatch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch(addToHistory(inputValue.trim()));
      dispatch(setShowSuggestions(false));
      navigate(`/jobs/search?query=${encodeURIComponent(inputValue.trim())}`);
    }
  };

  const handleInputFocus = () => {
    if (inputValue.length >= 3 && !isSearchPage) {
      dispatch(setShowSuggestions(true));
    }
  };

  const handleClear = () => {
    setInputValue('');
    dispatch(clearQuery());
    inputRef.current?.focus();
  };

  return (
    <div className="search-box" ref={searchContainerRef}>
      <form onSubmit={handleSubmit} className="search-box__form" role="search" aria-label="Site search">
        <div className="search-box__input-wrapper">
          <svg
            className="search-box__icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>

          <input
            ref={inputRef}
            type="text"
            className="search-box__input"
            placeholder="Search for jobs, skills..."
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            autoComplete="off"
          />

          {inputValue && (
            <button
              type="button"
              className="search-box__clear"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <button type="submit" className="search-box__submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </div>
  );
};