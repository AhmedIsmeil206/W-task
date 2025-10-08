export interface JobAttributes {
  title: string;
}

export interface SkillRelationship {
  id: string;
}

export interface JobRelationships {
  skills: SkillRelationship[];
}

export interface Job {
  id: string;
  type: string;
  attributes: JobAttributes;
  relationships: JobRelationships;
}

export interface JobsApiResponse {
  data: {
    jobs: Job[];
    meta: {
      next: number;
      count: number;
    };
  };
}

export interface JobDetailApiResponse {
  data: Job;
  included?: any[];
}

export interface JobsState {
  jobs: Job[];
  currentJob: Job | null;
  loading: boolean;
  error: string | null;
  cursor: number;
  hasMore: boolean;
  total: number;
}