import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rental } from '../models/rental.model';

@Injectable({
  providedIn: 'root'
})
export class RentalService {
  private apiUrl = 'http://localhost:5000/rentals';

  constructor(private http: HttpClient) { }

  getAllRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(this.apiUrl);
  }

  getPendingRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.apiUrl}/pending`);
  }

  getRentalById(id: number): Observable<Rental> {
    return this.http.get<Rental>(`${this.apiUrl}/${id}`);
  }

  getRentalsByCarId(carId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.apiUrl}/car/${carId}`);
  }

  createRental(rental: Partial<Rental>): Observable<Rental> {
    return this.http.post<Rental>(this.apiUrl, rental);
  }

  approveRental(id: number): Observable<Rental> {
    return this.http.put<Rental>(`${this.apiUrl}/${id}/approve`, {});
  }

  rejectRental(id: number): Observable<Rental> {
    return this.http.put<Rental>(`${this.apiUrl}/${id}/reject`, {});
  }
}
