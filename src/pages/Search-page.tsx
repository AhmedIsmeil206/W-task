import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useRedux';
import { addToHistory } from '../store/slices/searchSlice';
import { SearchBox } from '../components/search/search-box';
import { JobsList } from '../components/job/job-list';
import { Loading } from '../components/common/Loading';
import { ErrorMessage } from '../components/common/error-message';
import { searchService } from '../services/searchService';
import type { Job } from '../types/job';
import type { Skill } from '../types/skill';

export const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';
  const dispatch = useAppDispatch();
  const [searchResults, setSearchResults] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    const performSearch = async () => {
      if (!query || query.length < 3) {
        setSearchResults([]);
        setTotalResults(0);
        return;
      }
      setLoading(true);
      setError(null);

      try {
        dispatch(addToHistory(query));
        const result = await searchService.searchJobs(query);
        if (result.success && result.data) {
          setSearchResults(result.data.jobs);
          setTotalResults(result.data.total);
        } else {
          setSearchResults([]);
          setTotalResults(0);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
        setSearchResults([]);
        setTotalResults(0);
      } finally {
        setLoading(false);
      }
    };
    performSearch();
  }, [query, dispatch]);

  const skillsMap = useMemo(() => {
    const map = new Map<string, Skill>();
    for (const job of searchResults) {
      const skillRefs = job?.relationships?.skills;
      if (!Array.isArray(skillRefs)) continue;

      for (const skillRef of skillRefs) {
        const id = skillRef?.id;
        if (!id || map.has(id)) continue;
        map.set(id, {
          id,
          type: 'skill',
          attributes: {
            name: typeof id === 'string' ? `Skill ${id.slice(0, 6)}` : `Skill ${String(id)}`,
          },
        });
      }
    }

    return map;
  }, [searchResults]);

  return (
    <div className="search-page">
      <div className="search-page__header">
        <h1 className="search-page__title">Search Jobs</h1>
        <div className="search-page__search">
          <SearchBox />
        </div>
      </div>

      <div className="search-page__content">
        {loading && (
          <div className="search-page__loading">
            <Loading size="lg" text="Searching jobs..." />
          </div>
        )}
        
        {error && !loading && (
          <ErrorMessage message={error} />
        )}
        
        {!loading && !error && query && query.length >= 3 && (
          <>
            <div className="search-page__results-header">
              <h2 className="search-page__results-title">
                Search Results for: <span className="search-page__query-highlight">"{query}"</span>
              </h2>
              <p className="search-page__results-count">
                {totalResults} {totalResults === 1 ? 'job' : 'jobs'} found
              </p>
            </div>

            {searchResults.length > 0 ? (
              <JobsList 
                jobs={searchResults} 
                skillsMap={skillsMap}
              />
            ) : (
              <div className="search-page__no-results">
                <div className="empty-state">
                  <h2 className="empty-state__title">No Jobs Found</h2>
                  <p className="empty-state__message">
                    We couldn't find any jobs matching "{query}". Try searching with different keywords.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};