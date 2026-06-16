import apiClient from '@/shared/api/client';
import type { Course, CourseFormValues, PageResponse } from '@/shared/types';

export const courseService = {
  async getCourses(params: { page: number; size: number; search?: string }) {
    const response = await apiClient.get<PageResponse<Course>>('/courses', { params });
    return response.data;
  },

  async getCourseById(id: number | string) {
    const response = await apiClient.get<Course>(`/courses/${id}`);
    return response.data;
  },

  async createCourse(payload: CourseFormValues) {
    const response = await apiClient.post<Course>('/courses', payload);
    return response.data;
  },

  async updateCourse(id: number, payload: CourseFormValues) {
    const response = await apiClient.put<Course>(`/courses/${id}`, payload);
    return response.data;
  },

  async deleteCourse(id: number) {
    await apiClient.delete(`/courses/${id}`);
  },
};
