import React from 'react';
import { Link } from 'react-router-dom';
import type { Skill } from '../../types/skill';

interface SkillTagProps {
  skill: Skill;
  variant?: ' ';
  size?: 'sm' | 'md' | 'lg';
}

export const SkillTag: React.FC<SkillTagProps> = ({ 
  skill, 
  variant = 'default',
  size = 'md' 
}) => {
  return (
    <Link
      to={`/skill/${skill.id}`}
      className={`skill-tag skill-tag--${variant} skill-tag--${size}`}
    >
      {skill.attributes.name}
    </Link>
  );
};