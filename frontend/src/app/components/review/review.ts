import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReviewService } from '../../services/review.service';

@Component({
  selector: 'app-review',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container my-5">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card shadow-sm border-0 rounded-lg">
            <div class="card-header bg-primary text-white p-4">
              <h3 class="mb-0"><i class="bi bi-star-half me-2"></i> Write a Review</h3>
            </div>
            <div class="card-body p-5">
              <p class="text-muted mb-4">Please share your experience renting this vehicle. Your feedback helps our community!</p>

              <form (ngSubmit)="submitReview()" class="needs-validation">
                <div class="mb-4">
                  <label for="rating" class="form-label fw-bold text-dark">Overall Rating</label>
                  <select class="form-select form-select-lg" id="rating" [(ngModel)]="rating" name="rating" required>
                    <option value="" disabled selected>Select Rating</option>
                    <option value="5">5 - Excellent (Highly Recommend)</option>
                    <option value="4">4 - Very Good</option>
                    <option value="3">3 - Average</option>
                    <option value="2">2 - Poor</option>
                    <option value="1">1 - Terrible (Do Not Recommend)</option>
                  </select>
                </div>

                <div class="mb-4">
                  <label for="comment" class="form-label fw-bold text-dark">Detailed Review</label>
                  <textarea class="form-control" id="comment" [(ngModel)]="comment" name="comment" rows="5" placeholder="Was the car clean? Did the owner communicate well? Tell us all about it..." required></textarea>
                </div>

                <div class="d-flex justify-content-between align-items-center mt-5">
                  <button type="button" class="btn btn-light rounded-pill px-4" (click)="cancel()">Cancel</button>
                  <button type="submit" class="btn btn-primary rounded-pill px-5 shadow-sm fw-bold">Submit Review</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReviewComponent implements OnInit {
  carId!: number;
  rating: number = 5;
  comment: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private reviewService: ReviewService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('carId');
    if (id) {
      this.carId = +id;
    } else {
      this.cancel();
    }
  }

  submitReview(): void {
    if (this.carId && this.comment) {
      this.reviewService.addReview({
        CarId: this.carId,
        comment: this.comment,
        rating: this.rating
      }).subscribe(() => {
        alert('Review submitted successfully!');
        this.router.navigate(['/profile']);
      }, error => {
        alert(error.error?.error || 'Error submitting review');
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/profile']);
  }
}
