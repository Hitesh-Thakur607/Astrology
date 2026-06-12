# Astrologer CRM

Lightweight CRM for astrologers to manage clients and consultations.

## Overview

Full-stack app built with React (Vite), Node.js/Express, MongoDB (Mongoose), and Tailwind CSS. Key features:

- Client records with auto-derived zodiac sign from date of birth
- Consultation records with follow-up tracking and timeline
- Dashboard with upcoming and overdue follow-ups
- React Query for caching and server state

## Setup

1. Clone the repository.
2. Create a `.env` file in the project root based on `.env.example` and set `MONGO_URI`.
3. Start the server:

```bash
cd server
npm install
npm run seed   # seeds sample data
npm run dev    # or npm start
```

4. Start the client:

```bash
cd client
npm install
npm run dev
```

The client expects the server base URL in `client/.env` as `VITE_API_BASE_URL` (defaults to `http://localhost:5000/api`).

## Architecture

- `server/` — Express API, Mongoose models, controllers, validators, and centralized error handling. Routes are thin and delegate to controllers. Input validation uses `express-validator`.
- `client/` — Vite React app using React Router and React Query. `src/api` contains axios wrappers; `src/hooks` contains typed React Query hooks and mutations. UI built with Tailwind CSS.

## Scripts

- `server`: `npm run dev` (development with nodemon), `npm run start` (production)
- `client`: `npm run dev` (Vite)

## Notes

- Ensure MongoDB is running and reachable via `MONGO_URI` before running seed or starting the server.
