import React, { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchJobById, clearCurrentJob } from '../store/slices/jobsSlice';
import { Loading } from '../components/common/Loading';
import { ErrorMessage } from '../components/common/error-message';
import { SkillTag } from '../components/skill/skill-tag';
import { JobCard } from '../components/job/job-card';
import type { Skill } from '../types/skill';

export const JobDetailPage: React.FC = () => {
  const { uuid } = useParams<{ uuid: string }>();
  const dispatch = useAppDispatch();
  const { currentJob, jobs, loading, error } = useAppSelector((state) => state.jobs);

  useEffect(() => {
    if (uuid) {
      dispatch(fetchJobById(uuid));
    } return () => {
      dispatch(clearCurrentJob());
    };
  }, [uuid, dispatch]);

  const skillsMap = useMemo(() => {
    const map = new Map<string, Skill>();
    if (currentJob?.relationships?.skills) {
      currentJob.relationships.skills.forEach(skillRef => {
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
    } return map;
  }, [currentJob]);

  const relatedJobs = useMemo(() => {
    if (!currentJob || !jobs || jobs.length === 0) return [];
    
    const currentSkillIds = new Set(
      currentJob.relationships?.skills?.map(s => s.id) || []
    );
    return jobs
      .filter(job => job.id !== currentJob.id)
      .filter(job => {
        const jobSkillIds = job.relationships?.skills?.map(s => s.id) || [];
        return jobSkillIds.some(id => currentSkillIds.has(id));
      })
      .slice(0, 3); 
  }, [currentJob, jobs]);

  const relatedJobsSkillsMap = useMemo(() => {
    const map = new Map<string, Skill>();
    
    relatedJobs.forEach(job => {
      if (job?.relationships?.skills) {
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
  }, [relatedJobs]);

  if (loading) {
    return (
      <div className="job-detail-page">
        <Loading size="lg" text="Loading job details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-detail-page">
        <ErrorMessage message={error} />
        <Link to="/jobs" className="btn btn--primary" style={{ marginTop: '20px' }}>
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (!currentJob) {
    return (
      <div className="job-detail-page">
        <div className="empty-state">
          <h2 className="empty-state__title">Job Not Found</h2>
          <p className="empty-state__message">
            The job you're looking for doesn't exist.
          </p>
          <Link to="/jobs" className="btn btn--primary">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const jobSkills = Array.from(skillsMap.values());

  return (
    <div className="job-detail-page">
      <div className="job-detail__header">
        <Link to="/jobs" className="job-detail__back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Jobs
        </Link>
        <h1 className="job-detail__title">{currentJob.attributes.title}</h1>
      </div>

      <div className="job-detail__content">
        <div className="job-detail__section">
          <h2 className="job-detail__section-title">Required Skills</h2>
          {jobSkills.length > 0 ? (
            <div className="job-detail__skills">
              {jobSkills.map((skill) => (
                <SkillTag key={skill.id} skill={skill} size="md" />
              ))}
            </div>
          ) : (
            <p className="job-detail__empty">No skills listed for this job</p>
          )}
        </div>

        {relatedJobs.length > 0 && (
          <div className="job-detail__section">
            <h2 className="job-detail__section-title">Related Jobs</h2>
            <div className="job-detail__related-jobs">
              {relatedJobs.map((job) => { const relatedJobSkills: Skill[] = [];
                if (job.relationships?.skills) { job.relationships.skills.forEach(skillRef => {
                    const skill = relatedJobsSkillsMap.get(skillRef.id);
                    if (skill) relatedJobSkills.push(skill);
                  });
                }
                return (<JobCard key={job.id} job={job} skills={relatedJobSkills} />)
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};