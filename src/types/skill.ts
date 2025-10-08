export interface SkillAttributes {
  name: string;
  type?: string;
  importance?: string;
  level?: string;
}

export interface Skill {
  id: string;
  type: string;
  attributes: SkillAttributes;
}

export interface SkillDetailAttributes extends SkillAttributes {
  description?: string;
}

export interface JobReference {
  id: string;
  type: string;
}

export interface SkillReference {
  id: string;
  type: string;
}

export interface SkillDetailRelationships {
  jobs?: JobReference[];
  skills?: SkillReference[];
}

export interface SkillDetail {
  id: string;
  type: string;
  attributes: SkillDetailAttributes;
  relationships?: SkillDetailRelationships;
}

export interface SkillDetailResponse {
  data: {
    skill: SkillDetail;
    relatedJobs?: any[];
    relatedSkills?: any[];
  };
}

export interface SkillsState {
  currentSkill: SkillDetail | null;
  relatedJobs: any[];
  relatedSkills: Skill[];
  loading: boolean;
  error: string | null;
}