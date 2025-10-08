import { apiService } from "./api";
import type { SkillDetailResponse } from "../types/skill";

export const skillsService = {
    async fetchSkillById(skillId: string): Promise<SkillDetailResponse> {
        const response = await apiService.get<any>(`/skill/${skillId}`);
        return response;
    }
}