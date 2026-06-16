export interface Enrollment {
  id: number;
  userId: number;
  username: string;
  courseId: number;
  courseTitle: string;
  enrolledAt: string;
}

export interface EnrollmentRequest {
  courseId: number;
}
