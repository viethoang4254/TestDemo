export interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  createdAt: string;
}

export interface CourseFormValues {
  title: string;
  description: string;
  price: number;
}
