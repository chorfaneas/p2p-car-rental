export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  pricePerDay: number;
  available: boolean;
  latitude: number;
  longitude: number;
  imageData?: string;
  createdAt?: string;
  updatedAt?: string;
  UserId?: number;
}
