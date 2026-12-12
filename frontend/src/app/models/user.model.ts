export interface User {
  id: number;
  name: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
  age?: number;
  drivingExperienceYears?: number;
  createdAt?: string;
  updatedAt?: string;
}