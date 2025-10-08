import React from 'react';
import { JobCard } from './job-card';
import type { Job } from '../../types/job';
import type { Skill } from '../../types/skill';

interface JobsListProps {
  jobs: Job[];
  skillsMap: Map<string, Skill>;
  lastElementRef?: (node: HTMLElement | null) => void;
}

export const JobsList: React.FC<JobsListProps> = ({ jobs, skillsMap, lastElementRef }) => {

  //no jobs 
  if (!jobs || jobs.length === 0) {
    return (
      <div className="empty-state">
        <h2 className="empty-state__title">No Jobs Found</h2>
        <p className="empty-state__message">There are currently no jobs available.</p>
      </div>
    );
  }
  return (
    <div className="jobs-list">
      {jobs.map((job, index) => {
        const isLastItem = index === jobs.length - 1;
        
        const jobSkills: Skill[] = [];
        if (job.relationships?.skills && Array.isArray(job.relationships.skills)) {
          job.relationships.skills.forEach(skillRef => {
            const skill = skillsMap.get(skillRef.id);
            if (skill) {
              jobSkills.push(skill);
            }
          });
        }
        return (
          <div 
            key={job.id} 
            ref={isLastItem ? lastElementRef : undefined}
            className="jobs-list__item"
          >
            <JobCard job={job} skills={jobSkills} />
          </div>
        );
      })}
    </div>
  );
};