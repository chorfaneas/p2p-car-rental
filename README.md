# Peer-to-Peer Car Rental

Coursework for the MSc in *Advanced Informatics and Computing Systems – Software Development and Artificial Intelligence* (track: *Artificial Intelligence and Smart Software Applications*), Department of Informatics, University of Piraeus. Course: **Special Topics in Software Engineering** (object-oriented development with UML
following Agile/Scrum). Team project.

## Purpose
A car-sharing web application where users list cars and rent them from each other.

Backend (`backend/`): layered Express API (routes → controllers → services → repositories → Sequelize
models) for users (JWT auth), cars (with image upload), rentals, payments and reviews.

Frontend (`frontend/`, Angular): login/registration, car map (Leaflet), car details and booking,
profile and reviews, with route guards for authenticated and role-restricted pages.

`database/db_dump.sql` contains the MySQL schema with two test accounts.

## Access rules (API)
- Public: register, login, list and view cars, a car's rentals (availability) and reviews.
- Logged-in users: create cars and rentals (the renter is taken from the token), post reviews and payments.
- Own data only: a user can read, update or delete only their own account; a car can be changed or
  deleted only by its owner; a rental is visible to its renter and the car's owner, and is completed
  by the car's owner.
- Admins: list users and payments, and manage any of the above.
- Password hashes are never returned by the API.

## Technologies
Node.js, Express, Sequelize, MySQL, JWT, bcrypt, Multer; Angular, TypeScript, Leaflet.

## Installation
Tested with Node.js 22 and MySQL 8.

1. Database: import `database/db_dump.sql` (e.g. MySQL Workbench → Data Import/Restore).
2. Backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env    # fill in your MySQL credentials and a JWT secret
   npm run dev             # http://localhost:5000
   ```
3. Frontend:
   ```bash
   cd frontend
   npm install
   npx ng serve            # http://localhost:4200
   ```
