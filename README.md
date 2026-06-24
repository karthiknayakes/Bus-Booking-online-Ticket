# Bus Booking Online Ticket Website

A complete bus ticket booking web application built with React.js frontend and Node.js/Express backend with MongoDB.

## Project Structure

- `backend/` - Express API, MongoDB models, authentication, booking and payment routes.
- `frontend/` - React application, routes, pages, and responsive UI.

## Features

- Home page with bus search
- Bus listing and seat selection
- Passenger details and booking summary
- Mock payment flow with payment success page
- User authentication (register, login, forgot password)
- Dashboard with booking history
- Admin panel to add buses and manage routes
- JWT-based API authentication
- MongoDB data models for users, buses, routes, bookings, payments

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- MongoDB local or remote

### Backend

1. Open a terminal and navigate to `backend/`
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Copy `.env.example` to `.env` and update values:
   ```bash
   cp .env.example .env
   ```
4. Start backend:
   ```bash
   npm run dev
   ```

### Frontend

1. Open a terminal and navigate to `frontend/`
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Start frontend:
   ```bash
   npm start
   ```

### Notes

- Backend runs on `http://localhost:5000` by default.
- Frontend is configured to call the backend API at `http://localhost:5000/api`.
- Mock email and payment flows are simulated for demonstration.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `GET /api/auth/profile`
- `GET /api/buses`
- `GET /api/buses/:id`
- `POST /api/buses` (admin)
- `GET /api/routes`
- `POST /api/routes` (admin)
- `POST /api/bookings`
- `GET /api/bookings/history`
- `POST /api/payments`

## Project Notes

- Add route data and bus data through the admin panel or via API.
- Seats are generated dynamically in the seat selection page for demo purposes.
- The application uses local storage for booking state between steps.
