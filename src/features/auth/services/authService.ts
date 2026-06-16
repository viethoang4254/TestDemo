import apiClient from '@/shared/api/client';
import type { ApiMessageResponse, JwtResponse, LoginRequest, RegisterRequest } from '@/shared/types';

export const authService = {
  async login(payload: LoginRequest) {
    const response = await apiClient.post<JwtResponse>('/auth/login', payload);
    return response.data;
  },

  async register(payload: RegisterRequest) {
    const response = await apiClient.post<ApiMessageResponse>('/auth/register', payload);
    return response.data;
  },
};
