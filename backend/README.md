# Seed & Sip – Backend (Express + MongoDB)

## Setup
1. `cd backend`
2. `npm install`
3. Create `.env` from `.env.example` and fill values.
4. Run in dev: `npm run dev`

### ENV
- `PORT` default 5000
- `MONGO_URI` MongoDB Atlas connection string
- `JWT_SECRET` any random string
- `CLIENT_URL` front-end origin (e.g., http://localhost:5173)

### Routes
- `POST /api/auth/register` (first user auto-admin)
- `POST /api/auth/login`
- `GET /api/auth/me`

- `GET /api/seeds` (query: `q`, `lowstock=true`)
- `POST /api/seeds` (admin)
- `PUT /api/seeds/:id` (admin)
- `DELETE /api/seeds/:id` (admin)
- `PATCH /api/seeds/:id/adjust` (admin) body: `{ "delta": -5 }`

- `POST /api/enquiries` (public)
- `GET /api/enquiries` (admin)
- `PATCH /api/enquiries/:id` (admin)
