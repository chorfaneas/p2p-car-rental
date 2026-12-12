import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarService } from '../../services/car.service';
import { RentalService } from '../../services/rental.service';
import { ReviewService, Review } from '../../services/review.service';
import { Car } from '../../models/car.model';
import flatpickr from 'flatpickr';

@Component({
  selector: 'app-car-details',
  imports: [CommonModule, FormsModule],
  templateUrl: './car-details.html',
  styleUrl: './car-details.css'
})
export class CarDetailsComponent implements OnInit {
  car: Car | null = null;
  startDate: string = '';
  endDate: string = '';

  reviews: Review[] = [];
  disabledDates: {from: string, to: string}[] = [];
  datePickerInstance: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private carService: CarService,
    private rentalService: RentalService,
    private reviewService: ReviewService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.carService.getCarById(+id).subscribe(data => {
        this.car = data;
        this.loadReviews();
        this.loadDisabledDates();
      });
    }
  }

  loadDisabledDates(): void {
    if (!this.car) return;
    this.rentalService.getRentalsByCarId(this.car.id).subscribe(rentals => {
      this.disabledDates = rentals.map(r => ({
        from: r.startDate,
        to: r.endDate
      }));
      this.initDatePicker();
    });
  }

  initDatePicker(): void {
    setTimeout(() => {
      this.datePickerInstance = flatpickr('#dateRangePicker', {
        mode: 'range',
        minDate: 'today',
        disable: this.disabledDates,
        onChange: (selectedDates: Date[], dateStr: string, instance: any) => {
          if (selectedDates.length === 2) {
            // Adjust dates for local timezone to avoid off-by-one errors with toISOString
            const start = new Date(selectedDates[0].getTime() - (selectedDates[0].getTimezoneOffset() * 60000));
            const end = new Date(selectedDates[1].getTime() - (selectedDates[1].getTimezoneOffset() * 60000));
            this.startDate = start.toISOString().split('T')[0];
            this.endDate = end.toISOString().split('T')[0];
          } else {
            this.startDate = '';
            this.endDate = '';
          }
        }
      });
    }, 0);
  }

  getImageUrl(car: Car): string {
    return car.imageData || '';
  }

  loadReviews(): void {
    if (this.car) {
      this.reviewService.getReviewsForCar(this.car.id).subscribe(reviews => {
        this.reviews = reviews;
      });
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  submitRentalRequest(): void {
    if (!this.car || !this.startDate || !this.endDate) return;

    const start = new Date(this.startDate);
    const end = new Date(this.endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));

    if (days <= 0) {
      alert('End date must be after start date');
      return;
    }

    const totalPrice = days * this.car.pricePerDay;

    let userId = 1;
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload && payload.id) {
          userId = payload.id;
        }
      } catch (e) {
        console.error('Error decoding token', e);
      }
    }

    const rentalData = {
      startDate: this.startDate,
      endDate: this.endDate,
      totalPrice: totalPrice,
      CarId: this.car.id,
      UserId: userId
    };

    this.rentalService.createRental(rentalData).subscribe(() => {
      alert('Rental requested successfully!');
      this.router.navigate(['/profile']);
    }, error => {
      alert('Error requesting rental');
      console.error(error);
    });
  }
}
