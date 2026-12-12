import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarService } from '../../services/car.service';
import { Car } from '../../models/car.model';
import * as L from 'leaflet';

const iconRetinaUrl = 'marker-icon-2x.png';
const iconUrl = 'marker-icon.png';
const shadowUrl = 'marker-shadow.png';
const iconDefault = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = iconDefault;

@Component({
  selector: 'app-car-map',
  imports: [CommonModule, RouterLink],
  templateUrl: './car-map.html',
  styleUrl: './car-map.css'
})
export class CarMapComponent implements OnInit, AfterViewInit {
  private map: any;
  cars: Car[] = [];
  markersMap: { [carId: number]: L.Marker } = {};

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.carService.getAllCars().subscribe(data => {
      this.cars = data;
      if (this.map) {
        this.addMarkers();
      }
    });
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    this.map = L.map('map', {
      center: [37.9838, 23.7275], // Athens default
      zoom: 10
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
  }

  getImageUrl(car: Car): string {
    return car.imageData || '';
  }

  private addMarkers(): void {
    if (!this.map) return;

    this.cars.forEach(car => {
      const marker = L.marker([car.latitude || 37.9838, car.longitude || 23.7275]).addTo(this.map);

      const popupDiv = document.createElement('div');
      popupDiv.style.textAlign = 'center';
      popupDiv.style.minWidth = '120px';

      if (car.imageData) {
        const img = document.createElement('img');
        img.src = this.getImageUrl(car);
        img.alt = `${car.brand} ${car.model}`;
        img.style.width = '100%';
        img.style.height = '80px';
        img.style.objectFit = 'cover';
        img.style.marginBottom = '5px';
        img.style.borderRadius = '4px';
        popupDiv.appendChild(img);
      }

      const title = document.createElement('b');
      title.textContent = `${car.brand} ${car.model}`;
      popupDiv.appendChild(title);
      popupDiv.appendChild(document.createElement('br'));

      const price = document.createElement('span');
      price.style.color = '#0d6efd';
      price.style.fontWeight = 'bold';
      price.textContent = `$${car.pricePerDay}/day`;
      popupDiv.appendChild(price);
      popupDiv.appendChild(document.createElement('br'));

      const link = document.createElement('a');
      link.href = `/car/${car.id}`;
      link.className = 'btn btn-sm btn-primary mt-2 text-white';
      link.style.textDecoration = 'none';
      link.style.display = 'inline-block';
      link.textContent = 'View Details';
      popupDiv.appendChild(link);

      marker.bindPopup(popupDiv);
      this.markersMap[car.id] = marker;
    });
  }

  hoverCar(carId: number): void {
    const marker = this.markersMap[carId];
    if (marker) {
      marker.openPopup();
      // Optional: Add a custom bounce class if you implement custom CSS for it. Leaflet default marker doesn't bounce natively easily without plugins.
      const icon = marker.getElement();
      if (icon) {
        icon.style.transform = `${icon.style.transform} scale(1.2)`;
        icon.style.transition = 'transform 0.2s';
      }
    }
  }

  leaveCar(carId: number): void {
    const marker = this.markersMap[carId];
    if (marker) {
      marker.closePopup();
      const icon = marker.getElement();
      if (icon) {
        icon.style.transform = icon.style.transform.replace(' scale(1.2)', '');
      }
    }
  }
}