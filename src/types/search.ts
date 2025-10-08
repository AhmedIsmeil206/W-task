export interface SearchSuggestion {
  id: string;
  title: string;
  type: 'job' | 'skill' | 'company';
  count?: number;
}

export interface SearchState {
  query: string;
  suggestions: SearchSuggestion[];
  history: string[];
  loading: boolean;
  error: string | null;
  showSuggestions: boolean;
}

export interface SearchFilters {
  location?: string;
  jobType?: string;
  salaryRange?: [number, number];
  experienceLevel?: string;
}

export interface SearchResult {
  jobs: any[];
  total: number;
  page: number;
  limit: number;
}