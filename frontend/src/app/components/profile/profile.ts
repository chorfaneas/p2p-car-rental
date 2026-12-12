import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { CarService } from '../../services/car.service';
import { RentalService } from '../../services/rental.service';
import { ReviewService } from '../../services/review.service';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { Car } from '../../models/car.model';
import { Rental } from '../../models/rental.model';
import * as L from 'leaflet';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  myCars: Car[] = [];
  myRentals: Rental[] = [];
  ownerRentals: Rental[] = [];
  pendingRentals: Rental[] = [];
  myReviewedCarIds: number[] = [];

  editMode: boolean = false;
  editUser: Partial<User> = {};

  activeTab: 'RENTER' | 'OWNER' = 'RENTER';

  newCar: Partial<Car> = {
    brand: '',
    model: '',
    year: 2020,
    pricePerDay: 0,
    latitude: 37.9838,
    longitude: 23.7275
  };

  selectedFile: File | null = null;

  private map: L.Map | undefined;
  private marker: L.Marker | undefined;

  constructor(
    private userService: UserService,
    private carService: CarService,
    private rentalService: RentalService,
    private reviewService: ReviewService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.userService.getProfile().subscribe((res: any) => {
      this.user = res;
      this.editUser = { age: res.age, drivingExperienceYears: res.drivingExperienceYears };
      this.loadMyCars();
      this.loadMyRentals();
      this.loadMyReviews();
    });
  }

  loadMyReviews(): void {
    this.reviewService.getMyReviews().subscribe(reviews => {
      this.myReviewedCarIds = reviews.map(r => r.CarId);
    });
  }

  hasReviewed(carId: number): boolean {
    return this.myReviewedCarIds.includes(carId);
  }

  setActiveTab(tab: 'RENTER' | 'OWNER'): void {
    this.activeTab = tab;
    if (tab === 'OWNER') {
      setTimeout(() => {
        this.initMap();
      }, 0);
    }
  }

  private initMap(): void {
    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    const lat = this.newCar.latitude || 37.9838;
    const lng = this.newCar.longitude || 23.7275;

    this.map = L.map('locationMap').setView([lat, lng], 10);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.marker = L.marker([lat, lng], { draggable: true }).addTo(this.map);

    this.marker.on('dragend', (e) => {
      const position = this.marker!.getLatLng();
      this.newCar.latitude = position.lat;
      this.newCar.longitude = position.lng;
    });

    this.map.on('click', (e: L.LeafletMouseEvent) => {
      this.newCar.latitude = e.latlng.lat;
      this.newCar.longitude = e.latlng.lng;
      this.marker!.setLatLng([e.latlng.lat, e.latlng.lng]);
    });
  }

  updateLocationFromInputs(): void {
    if (this.map && this.marker && this.newCar.latitude !== undefined && this.newCar.longitude !== undefined) {
      this.marker.setLatLng([this.newCar.latitude, this.newCar.longitude]);
      this.map.setView([this.newCar.latitude, this.newCar.longitude]);
    }
  }

  updateProfile(): void {
    this.userService.updateProfile(this.editUser).subscribe(() => {
      this.loadProfile();
      this.editMode = false;
      alert('Profile updated successfully!');
    });
  }

  loadMyCars(): void {
    this.carService.getAllCars().subscribe((cars) => {
      if (this.user) {
        this.myCars = cars.filter(c => c.UserId === this.user!.id);
      } else {
        this.myCars = cars;
      }
    });
  }

  loadMyRentals(): void {
    this.rentalService.getAllRentals().subscribe((rentals) => {
      if (this.user) {
        this.myRentals = rentals.filter(r => r.UserId === this.user!.id);
        const myCarIds = this.myCars.map(c => c.id);
        this.ownerRentals = rentals.filter(r => r.CarId && myCarIds.includes(r.CarId));
      } else {
        this.myRentals = rentals;
        this.ownerRentals = rentals;
      }
    });

    // Also load pending rentals for admin to approve
    this.rentalService.getPendingRentals().subscribe(rentals => {
      this.pendingRentals = rentals;
    });
  }

  onFileSelected(event: any): void {
    if (event.target.files && event.target.files[0]) {
      this.selectedFile = event.target.files[0];
    }
  }

  createCar(): void {
    if (this.user) {
      this.newCar.UserId = this.user.id;
    }
    this.carService.createCar(this.newCar, this.selectedFile || undefined).subscribe(() => {
      this.loadMyCars();
      alert('Car added successfully!');
      // Reset form
      this.newCar = {
        brand: '',
        model: '',
        year: 2020,
        pricePerDay: 0,
        latitude: 37.9838,
        longitude: 23.7275
      };
      this.selectedFile = null;
      if (this.marker && this.map) {
        this.marker.setLatLng([37.9838, 23.7275]);
        this.map.setView([37.9838, 23.7275]);
      }
    }, error => alert('Error adding car'));
  }

  approveRental(id: number): void {
    this.rentalService.approveRental(id).subscribe(() => {
      this.loadMyRentals();
    });
  }

  rejectRental(id: number): void {
    this.rentalService.rejectRental(id).subscribe(() => {
      this.loadMyRentals();
    });
  }

  writeReview(carId: number): void {
    this.router.navigate(['/review', carId]);
  }
}