import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Review {
  id?: number;
  CarId: number;
  UserId?: number;
  comment: string;
  rating: number;
  createdAt?: string;
  User?: { id: number; name: string };
}

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl = 'http://localhost:5000/reviews';

  constructor(private http: HttpClient) { }

  getReviewsForCar(carId: number): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/car/${carId}`);
  }

  getMyReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/user`);
  }

  addReview(review: Review): Observable<Review> {
    return this.http.post<Review>(this.apiUrl, review);
  }
}
