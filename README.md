# Smart Appointment Booking System

A full-stack appointment booking system built with **Node.js/Express**,
**MongoDB (Mongoose)**, and **React (Vite)**.

## Features

- **Doctor Slot Availability Form** — doctors register available time windows
  (with validation: numeric doctor ID, future date only, end time after start
  time, slot duration of 15/30/45/60 min). The same doctor ID can be used
  across multiple entries.
- **Appointment Booking Page** — patients pick a doctor from a dropdown of all
  unique doctor IDs, browse available slots for a given date (with
  PREVIOUS/NEXT day navigation), click an open slot, confirm via a popup,
  and the slot is instantly locked from further booking.

## Tech Stack

| Layer     | Technology                     |
|-----------|---------------------------------|
| Backend   | Node.js, Express                |
| Database  | MongoDB, Mongoose                |
| Frontend  | React (Vite), React Router, Axios |

## Project Structure

```
appointment-booking-system/
├── backend/
│   ├── config/db.js                 # MongoDB connection
│   ├── controllers/                 # Request handlers + validation
│   ├── models/                      # Mongoose schemas
│   ├── routes/                      # Express route definitions
│   ├── utils/generateTimeSlots.js   # Slot-splitting logic
│   └── server.js                    # App entry point
└── frontend/
    ├── src/
    │   ├── api/api.js               # Axios API client
    │   ├── components/              # Form, Booking page, Modal, Navbar
    │   └── utils/dateUtils.js       # Date formatting helpers
    └── vite.config.js               # Dev proxy to backend
```

## Getting Started

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env      # then edit MONGO_URI if needed
npm run dev                # starts on http://localhost:5000
```

Make sure MongoDB is running locally (or update `MONGO_URI` in `.env` to
point at a MongoDB Atlas cluster).

### 2. Frontend setup

```bash
cd frontend
npm install
npm run dev                # starts on http://localhost:3000
```

The Vite dev server proxies all `/api/*` requests to the backend on port
5000, so no CORS configuration is needed during development.

### 3. Using the app

1. Open `http://localhost:3000/` — the **Doctor Availability** page.
   Add one or more availability windows for a doctor ID.
2. Go to `http://localhost:3000/book` — the **Book Appointment** page.
   Select the doctor, browse slots by date, click a slot, and confirm
   the booking in the popup.

## API Reference

| Method | Endpoint                      | Description                                    |
|--------|--------------------------------|-------------------------------------------------|
| POST   | `/api/availability`            | Create a new availability window               |
| GET    | `/api/availability/doctors`    | List unique doctor IDs                          |
| GET    | `/api/bookings/slots`          | Get slots (with booked status) for a doctor/date|
| POST   | `/api/bookings`                | Confirm a booking for a specific slot           |

## Design Notes

- Slots are **generated dynamically** from availability windows rather than
  pre-stored, so changing a doctor's availability window doesn't require any
  slot migration.
- A **unique compound index** on `Booking(doctorId, date, slotStart)`
  prevents two patients from double-booking the same slot even under
  concurrent requests — the API returns `409 Conflict` if this happens.
- All dates are normalized to **UTC midnight** on both write (availability,
  booking) and read (slot lookup) so date-only comparisons are reliable
  regardless of server/browser timezone.
