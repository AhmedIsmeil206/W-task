import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { jobsService } from '../../services/jobsService';
import type { JobsState, Job } from '../../types/job';

const initialState: JobsState = {
    jobs: [],
    currentJob: null,
    loading: false,
    error: null,
    cursor: 0,
    hasMore: true,
    total: 0
}

export const fetchJobs = createAsyncThunk(
  'jobs/fetchJobs',
  async ({ cursor = 0, limit = 12 }: { cursor?: number; limit?: number }, { rejectWithValue }) => {
    try {
      const response = await jobsService.fetchJobs(cursor, limit);
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to fetch jobs'
      );
    }
  }
);

export const fetchMoreJobs = createAsyncThunk(
  'jobs/fetchMoreJobs',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as any;
      const { cursor } = state.jobs;
      const response = await jobsService.fetchJobs(cursor, 12);
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to fetch more jobs'
      );
    }
  }
);

export const fetchJobById = createAsyncThunk(
  'jobs/fetchJobById',
  async (jobId: string, { rejectWithValue }) => {
    try {
      const response = await jobsService.fetchJobById(jobId);
      return response;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to fetch job'
      );
    }
  }
);

const jobsSlice = createSlice({
    name: 'jobs',
    initialState,
    reducers: {
        resetJobs: (state) => {
            state.jobs = []
            state.cursor = 0
            state.hasMore = true
            state.total = 0
            state.error = null
        },
        clearCurrentJob: (state) => {
            state.currentJob = null 
        },
    },
    extraReducers:(builder) => {
        builder.addCase(fetchJobs.pending, (state) => {
            state.loading = true
            state.error = null
        })

        builder.addCase(fetchJobs.fulfilled, (state, action) => {
            state.loading = false;
            
            const jobsData: Job[] = action.payload?.data?.jobs || [];
            const totalCount = action.payload?.data?.meta?.count || 0;
            const nextCursor = action.payload?.data?.meta?.next || 0;
            
            state.jobs = jobsData;
            state.cursor = nextCursor;
            state.total = totalCount;
            state.hasMore = jobsData.length === 12 && state.cursor < totalCount;
        })

        builder.addCase(fetchJobs.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || 'Failed to fetch jobs';
            state.jobs = [];
        })
        builder.addCase(fetchMoreJobs.pending, (state) => {
            state.loading = true;
        });
        
        builder.addCase(fetchMoreJobs.fulfilled, (state, action) => {
            state.loading = false;
            
            const newJobs: Job[] = action.payload?.data?.jobs || [];
            const nextCursor = action.payload?.data?.meta?.next || 0;
    
            const existingIds = new Set(state.jobs.map(job => job.id));
            const uniqueNewJobs = newJobs.filter(job => !existingIds.has(job.id));
            
            state.jobs = [...state.jobs, ...uniqueNewJobs];
            state.cursor = nextCursor;
            state.hasMore = uniqueNewJobs.length > 0 && state.cursor < state.total;
        });
        
        builder.addCase(fetchMoreJobs.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || 'Failed to fetch more jobs';
        });

        // Fetch job by ID
        builder.addCase(fetchJobById.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        
        builder.addCase(fetchJobById.fulfilled, (state, action) => {
            console.log('✅ fetchJobById.fulfilled - Full payload:', action.payload);
            state.loading = false;
            
            // Handle nested response structure
            const payload = action.payload as any;
            if (payload?.data?.job) {
                state.currentJob = payload.data.job;
            } else if (payload?.data) {
                state.currentJob = payload.data;
            } else {
                state.currentJob = payload;
            }
            
            console.log('📋 Current job set:', state.currentJob);
        });
        
        builder.addCase(fetchJobById.rejected, (state, action) => {
            console.log('❌ fetchJobById.rejected:', action.payload);
            state.loading = false;
            state.error = action.payload as string || 'Failed to fetch job details';
        });
    }
})

export const { resetJobs, clearCurrentJob } = jobsSlice.actions;
export default jobsSlice.reducer;