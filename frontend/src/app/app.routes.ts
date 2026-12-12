import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { ProfileComponent } from './components/profile/profile';
import { CarMapComponent } from './components/car-map/car-map';
import { CarDetailsComponent } from './components/car-details/car-details';
import { ReviewComponent } from './components/review/review';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {path: 'login', component: Login},
    {path: 'register', component: Register},
    {path: 'profile', component: ProfileComponent, canActivate: [authGuard]},
    {path: 'map', component: CarMapComponent},
    {path: 'car/:id', component: CarDetailsComponent},
    {path: 'review/:carId', component: ReviewComponent, canActivate: [authGuard]},
    {path: '', redirectTo: '/map', pathMatch: 'full'}
];