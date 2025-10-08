import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchSkillById, clearCurrentSkill } from '../store/slices/skillsSlice';
import { Loading } from '../components/common/Loading';
import { ErrorMessage } from '../components/common/error-message';
import { SkillTag } from '../components/skill/skill-tag';

export const SkillDetailPage: React.FC = () => {
  const { uuid } = useParams<{ uuid: string }>();
  const dispatch = useAppDispatch();
  const { currentSkill, relatedJobs, relatedSkills, loading, error } = useAppSelector((state) => state.skills)
  
  const allJobs = useAppSelector((state) => state.jobs.jobs);
  useEffect(() => {
    if (uuid) {dispatch(fetchSkillById(uuid))} 
    return () => { dispatch(clearCurrentSkill())}
  }, [uuid, dispatch]);
  
  const jobsUsingThisSkill = React.useMemo(() => {
    if (relatedJobs && relatedJobs.length > 0) {
      return relatedJobs
    }
    if (!uuid || !allJobs || allJobs.length === 0) return [];
    return allJobs.filter(job => job.relationships?.skills?.some(skill => skill.id === uuid))
  }, [uuid, relatedJobs, allJobs]);

  if (loading) {
    return (
      <div className="skill-detail-page">
        <Loading size="lg" text="Loading skill details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="skill-detail-page">
        <ErrorMessage message={error} />
        <Link to="/jobs" className="btn btn--primary" style={{ marginTop: '20px' }}>
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (!currentSkill) {
    return (
      <div className="skill-detail-page">
        <div className="empty-state">
          <h2 className="empty-state__title">Skill Not Found</h2>
          <p className="empty-state__message">
            The skill you're looking for doesn't exist.
          </p>
          <Link to="/jobs" className="btn btn--primary">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="skill-detail-page">
      <div className="skill-detail__header">
        <button 
          onClick={() => window.history.back()} 
          className="skill-detail__back-link"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back
        </button>
        <h1 className="skill-detail__title">{currentSkill.attributes.name}</h1>
        {currentSkill.attributes.description && (
          <p className="skill-detail__description">
            {currentSkill.attributes.description}
          </p>
        )}
      </div>

      <div className="skill-detail__content">
        {jobsUsingThisSkill && jobsUsingThisSkill.length > 0 && (
          <div className="skill-detail__section">
            <h2 className="skill-detail__section-title">
              Jobs requiring this skill ({jobsUsingThisSkill.length})
            </h2>
            <div className="skill-detail__jobs-list">
              {jobsUsingThisSkill.map((job) => (
                <Link 
                  key={job.id} 
                  to={`/job/${job.id}`}
                  className="skill-detail__job-item"
                >
                  <h3 className="skill-detail__job-title">{job.attributes?.title || 'Untitled Job'}</h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedSkills && relatedSkills.length > 0 && (
          <div className="skill-detail__section">
            <h2 className="skill-detail__section-title">
              Related Skills ({relatedSkills.length})
            </h2>
            <div className="skill-detail__skills-list">
              {relatedSkills.map((skill) => (
                <SkillTag key={skill.id} skill={skill} size="md" />
              ))}
            </div>
          </div>
        )}

        {(!jobsUsingThisSkill || jobsUsingThisSkill.length === 0) && 
         (!relatedSkills || relatedSkills.length === 0) && (
          <div className="skill-detail__empty">
            <p>No related jobs or skills found</p>
          </div>
        )}
      </div>
    </div>
  );
};