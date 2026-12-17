# Peer-to-Peer Car Rental

Coursework for the MSc in *Advanced Informatics and Computing Systems – Software Development and Artificial Intelligence* (track: *Artificial Intelligence and Smart Software Applications*), Department of Informatics, University of Piraeus. Course: **Special Topics in Software Engineering** (object-oriented development with UML
following Agile/Scrum). Team project: the code includes work by other team members. Repository maintained by Christos Orfaneas.

## Purpose
A car-sharing web application where users list cars and rent them from each other.

Backend (`backend/`): layered Express API (routes → controllers → services → repositories → Sequelize
models) for users (JWT auth), cars (with image upload), rentals, payments and reviews.

Frontend (`frontend/`, Angular): login/registration, car map (Leaflet), car details and booking,
profile and reviews, with route guards for authenticated and role-restricted pages.

`database/db_dump.sql` contains the MySQL schema with two test accounts.

## Configuration
`backend/.env` (git-ignored; copy it from `backend/.env.example`). There are no default values: the
server stops at startup and lists any missing variable.

| Variable | Required | What it is |
|---|---|---|
| `DB_HOST` | yes | MySQL host, e.g. `localhost` |
| `DB_NAME` | yes | Schema name, e.g. `car_rental` |
| `DB_USER` | yes | MySQL user |
| `DB_PASS` | yes (may be empty) | Password of that MySQL user |
| `JWT_SECRET` | yes | Any long random string; used to sign login tokens |

The app uses no Google sign-in and sends no e-mail, so it needs no Google or Gmail credentials.
The API always listens on port 5000.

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
The team's original setup used Node.js 22.17 and MySQL 8.0.45.

1. Database: create an empty schema named `car_rental`, then import `database/db_dump.sql` into it
   (e.g. MySQL Workbench → Data Import/Restore). The dump has no `CREATE DATABASE` statement.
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

## How to test
This procedure has **not** been run since the access-control changes: they were checked only against
the API with an in-memory SQLite database, not with MySQL and the Angular app. Expected results
below follow from the code, not from a recorded run.

Setup:
1. Start MySQL 8, create the `car_rental` schema and import `database/db_dump.sql` (see Installation).
   It creates the `users`, `cars`, `rentals` and `reviews` tables with sample rows.
2. In `backend/.env` set `DB_USER`, `DB_PASS` and a `JWT_SECRET`, then run `npm run dev` in `backend/`.
   The console should print `Database connected` and `Server running on port 5000`.
3. Run `npx ng serve` in `frontend/` and open http://localhost:4200 (it redirects to `/map`).

Manual end-to-end steps:
1. Register two accounts (A and B) at `/register`. The sample users in the dump have unknown
   passwords, so use new accounts.
2. Log in as A, open the profile and add a car with a photo, setting its location by dragging the
   marker on the profile's map.
3. Log out, log in as B, open the car from `/map`, pick dates and request a rental.
4. Request the same car again for overlapping dates: the request should be refused.
5. Log in as A: the request appears under pending rentals; approve it.
6. As B, leave a review for the car and check it appears on the car's page.
7. Access checks: without logging in, `GET http://localhost:5000/users` should return 401; as B,
   `PUT http://localhost:5000/cars/<A's car id>` should return 403.

Known gaps:
- The dump has no `payments` table and the backend never calls `sequelize.sync()`, so the
  `/payments` endpoints will fail until that table is created.
- The dump's table names are lowercase (`users`), while Sequelize looks for `Users`. This works on
  Windows and macOS MySQL (case-insensitive table names by default) but not on a default Linux install.
