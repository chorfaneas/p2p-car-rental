import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private apiUrl = 'http://localhost:5000/cars';

  constructor(private http: HttpClient) { }

  getAllCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.apiUrl);
  }

  getCarById(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${id}`);
  }

  createCar(car: Partial<Car>, file?: File): Observable<Car> {
    if (file) {
      const formData = new FormData();
      formData.append('brand', car.brand || '');
      formData.append('model', car.model || '');
      formData.append('year', (car.year || '').toString());
      formData.append('pricePerDay', (car.pricePerDay || '').toString());
      formData.append('latitude', (car.latitude || '').toString());
      formData.append('longitude', (car.longitude || '').toString());
      formData.append('image', file);

      return this.http.post<Car>(this.apiUrl, formData);
    } else {
      return this.http.post<Car>(this.apiUrl, car);
    }
  }

  updateCar(id: number, car: Partial<Car>): Observable<Car> {
    return this.http.put<Car>(`${this.apiUrl}/${id}`, car);
  }

  deleteCar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
