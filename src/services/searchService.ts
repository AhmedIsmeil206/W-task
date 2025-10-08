import { apiService } from './api';
import type { SearchSuggestion } from '../types/search';

interface Job {
  id: string;
  attributes?: {
    title?: string[]; 
    [k: string]: any;
  };
  relationships?: {
    skills?: string[];
    [k: string]: any;
  };
  [k: string]: any;
}

function normalizeJobsPayload(payload: unknown): Job[] {
  if (!payload) return []

  if (Array.isArray(payload)) {
    return payload as Job[]
  }

 if (typeof payload === 'object' && payload !== null) {
    const p = payload as Record<string, unknown>
    
    if (Array.isArray(p['data'])) return p['data'] as Job[];
    if (Array.isArray(p['jobs'])) return p['jobs'] as Job[];
    if (Array.isArray(p['results'])) return p['results'] as Job[];

    for (const key of Object.keys(p)) {
      const keyValue = p[key];
      if (Array.isArray(keyValue)) {
        return keyValue as Job[];
      }
      if (keyValue && typeof keyValue === 'object' && Array.isArray((keyValue as any).items)) {
        return (keyValue as any).items as Job[]
      }
    }
  }

  return [];
}

class SearchService {
  async getSearchSuggestions(query: string): Promise<SearchSuggestion[]> {
    try {
      if (!query || query.length < 3) {
        return [];
      }
      const response = await apiService.get<any>(`/jobs`);
      const payload = response.data;
      const jobs = normalizeJobsPayload(payload);
      if (!Array.isArray(jobs)) {
        return [];
      }

      const matchingTitles = new Map<string, number>()
      const qLower = query.toLowerCase()

      for (const job of jobs) {
        const titleCandidate =
            (job.attributes && Array.isArray(job.attributes.title) && job.attributes.title[0])|| 
            (job.attributes && typeof job.attributes.title === 'string' && job.attributes.title)|| 
            (job['title'] && typeof job['title'] === 'string' && job['title'])|| 
            ''

        if (!titleCandidate) continue;
        const title = String(titleCandidate).trim()
        if (!title) continue

        if (title.toLowerCase().includes(qLower)) {
          matchingTitles.set(title, (matchingTitles.get(title) || 0) + 1)
        }
      }

      const suggestions: SearchSuggestion[] = Array.from(matchingTitles.entries())
        .slice(0, 5)
        .map(([title, count], idx) => ({
          id: `suggestion-${idx}-${encodeURIComponent(title).slice(0, 30)}`,
          title,
          type: 'job',
          count,
        }));

      return suggestions;
    } catch (error) {
      return [];
    }
  }

  async searchJobs(query: string, page: number = 1, limit: number = 12) {
    try {
      const response = await apiService.get<any>(`/jobs`)
      const jobsArray = response?.data?.jobs || [];

      if (!Array.isArray(jobsArray)) {
        return {
          data: {
            jobs: [],
            total: 0,
            page,
            limit,
          },
          success: false,
        };
      }

      const qLower = (query || '').toLowerCase();

      const filteredJobs = jobsArray.filter((job: any) => {
        const title = job?.attributes?.title || '';
        const matches = title.toLowerCase().includes(qLower);
        if (matches) {
        }
        return matches;
      });

      const paged = filteredJobs.slice((page - 1) * limit, page * limit);

      return {
        data: {
          jobs: paged,
          total: filteredJobs.length,
          page,
          limit,
        },
        success: true,
      };
    } catch (error) {
      throw error;
    }
  }
}

export const searchService = new SearchService();