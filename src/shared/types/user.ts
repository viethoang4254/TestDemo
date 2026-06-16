export interface User {
  id: number;
  username: string;
  fullName: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface ProfileFormValues {
  fullName: string;
  email: string;
}

export interface DashboardStats {
  users: number;
  courses: number;
  enrollments: number;
}
