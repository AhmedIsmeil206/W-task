import React, { useEffect, useMemo, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { fetchJobs, fetchMoreJobs } from '../store/slices/jobsSlice';
import { JobsList } from '../components/job/job-list';
import { Loading } from '../components/common/Loading';
import { ErrorMessage } from '../components/common/error-message';
import type { Skill } from '../types/skill';

export const JobsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const hasFetchedRef = useRef(false);
  
  const { jobs, loading, error, hasMore, total } = useAppSelector(
    (state) => state.jobs
  );
  const jobsList = Array.isArray(jobs) ? jobs : [];

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      dispatch(fetchJobs({ cursor: 0, limit: 12 }));
    }
  }, [dispatch]);
  const handleLoadMore = () => {
    if (!loading && hasMore) {
      dispatch(fetchMoreJobs());
    }
  };

  const lastElementRef = useInfiniteScroll({
    loading,
    hasMore,
    onLoadMore: handleLoadMore,
    threshold: 300,
    rootMargin: '300px',
  });

  const skillsMap = useMemo(() => {
    const map = new Map<string, Skill>();
    jobsList.forEach(job => {
      if (job?.relationships?.skills && Array.isArray(job.relationships.skills)) {
        job.relationships.skills.forEach(skillRef => {
          if (!map.has(skillRef.id)) {
            map.set(skillRef.id, {
              id: skillRef.id,
              type: 'skill',
              attributes: {
                name: `Skill-${skillRef.id.slice(0, 6)}`,
              },
            });
          }
        });
      }
    });
    return map;
  }, [jobsList]);


  if (loading && jobsList.length === 0) {
    return (
      <div className="jobs-page">
        <div className="jobs-page__header" >
          <h1 className="jobs-page__title">All Jobs</h1>
        </div>
        <div className="jobs-page__content">
          <Loading size="lg" text="Loading jobs..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="jobs-page">
        <div className="jobs-page__header">
          <h1 className="jobs-page__title">All Jobs</h1>
        </div>
        <div className="jobs-page__content">
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  return (
    <div className="jobs-page">
      <div className="jobs-page__header">
        <h1 className="jobs-page__title">
          All Jobs ({total})
        </h1>
      </div>

      <div className="jobs-page__content">
        {jobsList.length > 0 ? (
          <>
            <JobsList 
              jobs={jobsList} 
              skillsMap={skillsMap}
              lastElementRef={lastElementRef}
            />
            
            {loading && (
              <div className="jobs-page__loading-more">
                <Loading size="md" text="Loading more jobs..." />
              </div>
            )}
            
            {!loading && !hasMore && (
              <div className="jobs-page__end-message">
                <p>you found the {total} jobs!</p>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <h2 className="empty-state__title">No Jobs Found</h2>
            <p className="empty-state__message">
              There are currently no jobs available.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};