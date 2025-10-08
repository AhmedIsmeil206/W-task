import { apiService } from "./api";
import type { JobsApiResponse, JobDetailApiResponse } from "../types/job";

export const jobsService = {
    async fetchJobs(cursor: number = 0, limit: number = 12): Promise<JobsApiResponse> {
        const response = await apiService.get<JobsApiResponse>(
            `/jobs?cursor=${cursor}&limit=${limit}`
        )
        return response
    },

    async fetchJobById(jobId: string): Promise<JobDetailApiResponse> {
        const response = await apiService.get<JobDetailApiResponse>(`/job/${jobId}`)
        return response
    }
};