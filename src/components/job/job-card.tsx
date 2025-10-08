import React from 'react';
import { Link } from 'react-router-dom';
import { SkillTag } from '../skill/skill-tag';
import type { Job } from '../../types/job';
import type { Skill } from '../../types/skill';

interface JobCardProps {
  job: Job;
  skills?: Skill[];
}

export const JobCard: React.FC<JobCardProps> = ({ job, skills = [] }) => {
  if (!job || !job.attributes) {
    return null;
  }

  const { title } = job.attributes;
  const maxSkillsToShow = 2;
  const displaySkills = skills.slice(0, maxSkillsToShow);

  return (
    <div className="job-card">
      <div className="job-card__content">
        <h3 className="job-card__title">
          <Link to={`/job/${job.id}`} className="job-card__title-link">
            {title}
          </Link>
        </h3>

        <div className="job-card__skills">
          <h4 className="job-card__skills-label">Related skills:</h4>
          <div className="job-card__skills-list">
            {displaySkills.length > 0 ? (
              <>
                {displaySkills.map((skill) => (
                  <SkillTag key={skill.id} skill={skill} size="sm" />
                ))}
              </>
            ) : (
              <span className="job-card__skills-empty">No skills listed</span>
            )}
          </div>
        </div>
      </div>

      <div className="job-card__footer">
        <Link to={`/job/${job.id}`} className="job-card__view-btn">
          View Job Detail
        </Link>
      </div>
    </div>
  );
};