import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { skillsService } from '../../services/skillsService';
import type { SkillsState } from '../../types/skill';

const initialState: SkillsState = {
    currentSkill: null,
    relatedJobs:[],
    relatedSkills:[],
    loading:false,
    error:null
}

export const fetchSkillById = createAsyncThunk(
    'skills/fetchSkillById',
    async (skillId: string, {rejectWithValue})=>{
        try{
            const response = await skillsService.fetchSkillById(skillId)
            return response
        } catch (error){
            return rejectWithValue (error instanceof Error? error.message:'No skills fetched')
        }
    }
)

const skillsSlice= createSlice({
    name: ' skills',
    initialState,
    reducers: {
        clearCurrentSkill: (state)=>{
            state.currentSkill = null
            state.relatedJobs= []
            state.relatedSkills=[]
        }
    },

    extraReducers: (builder)=>{
        builder.addCase(fetchSkillById.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        
        builder.addCase(fetchSkillById.fulfilled, (state, action) => {
            state.loading = false;
            const payload = action.payload as any;
        
            if (payload?.data?.skill) {
                state.currentSkill = payload.data.skill;
            } else if (payload?.data) {
                state.currentSkill = payload.data;
            } else {
                state.currentSkill = payload;
            }
            state.relatedJobs = payload?.data?.relatedJobs || 
                               payload?.data?.jobs || 
                               payload?.included?.filter((item: any) => item.type === 'job') || 
                               [];
            state.relatedSkills = payload?.data?.relatedSkills || 
                                 payload?.data?.skills || 
                                 payload?.included?.filter((item: any) => item.type === 'skill') || 
                                 [];
        });
        
        builder.addCase(fetchSkillById.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || 'Failed to fetch skill';
        });

    }

})

export const { clearCurrentSkill } = skillsSlice.actions;
export default skillsSlice.reducer;