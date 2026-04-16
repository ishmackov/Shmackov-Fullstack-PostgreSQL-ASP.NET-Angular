export interface User {
  id: number;
  name: string;
  phoneNumber: string;
  dateOfBirth: string;
  points: number;
}

export interface UserResponse {
  data: User[];
  totalCount?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}