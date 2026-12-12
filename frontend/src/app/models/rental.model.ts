import { User } from './user.model';
import { Car } from './car.model';

export interface Rental {
  id: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
  UserId: number;
  CarId: number;
  User?: User;
  Car?: Car;
  createdAt?: string;
  updatedAt?: string;
}