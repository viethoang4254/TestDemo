import apiClient from '@/shared/api/client';
import type { Enrollment, PageResponse } from '@/shared/types';

export const enrollmentService = {
  async getEnrollments(params: { page: number; size: number; search?: string }) {
    const response = await apiClient.get<PageResponse<Enrollment>>('/enrollments', { params });
    return response.data;
  },

  async deleteEnrollment(id: number) {
    await apiClient.delete(`/enrollments/${id}`);
  },

  async enrollInCourse(courseId: number) {
    const response = await apiClient.post<Enrollment>('/enrollments', { courseId });
    return response.data;
  },

  async getMyEnrollments(params: { page: number; size: number }) {
    const response = await apiClient.get<PageResponse<Enrollment>>('/enrollments/my', { params });
    return response.data;
  },

  async cancelMyEnrollment(id: number) {
    await apiClient.delete(`/enrollments/my/${id}`);
  },
};
