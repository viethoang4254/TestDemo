import apiClient from '@/shared/api/client';
import type { DashboardStats, PageResponse, ProfileFormValues, User } from '@/shared/types';

export const userService = {
  async getUsers(params: { page: number; size: number }) {
    const response = await apiClient.get<PageResponse<User>>('/users', { params });
    return response.data;
  },

  async getProfile() {
    const response = await apiClient.get<User>('/users/me');
    return response.data;
  },

  async updateProfile(payload: ProfileFormValues) {
    const response = await apiClient.put<User>('/users/me', payload);
    return response.data;
  },

  async getDashboardStats() {
    const response = await apiClient.get<DashboardStats>('/users/stats');
    return response.data;
  },

  async changeRole(id: number, role: string) {
    const response = await apiClient.put<User>(`/users/${id}/role`, { role });
    return response.data;
  },

  async deleteUser(id: number) {
    await apiClient.delete(`/users/${id}`);
  },
};
