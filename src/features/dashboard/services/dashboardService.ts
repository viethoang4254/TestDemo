import apiClient from '@/shared/api/client';
import type { DashboardStats } from '@/shared/types';

export const dashboardService = {
    async getDashboardStats() {
        const response = await apiClient.get<DashboardStats>('/users/stats');
        return response.data;
    },
};
