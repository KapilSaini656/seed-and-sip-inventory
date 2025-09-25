# Seed & Sip – Seed Inventory & Sales Dashboard (MERN)

A college-ready + resume-worthy project simulating a real startup use case.

## What’s inside?
- **Backend**: Node.js, Express, JWT auth, MongoDB (Mongoose)
- **Frontend**: React + Vite, water.css for quick styling
- **Features**:
  - Auth (first registered user becomes **admin**)
  - Seeds CRUD, stock adjustment, low-stock filter
  - Public enquiry form + admin enquiries list

---

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env   # edit MONGO_URI, JWT_SECRET, CLIENT_URL
npm run dev
```

### 2) Frontend
```bash
cd ../frontend
npm install
cp .env.example .env   # optional: change VITE_API_URL
npm run dev
```

Open frontend at http://localhost:5173

> First, create your **admin** by registering via Postman:
POST http://localhost:5000/api/auth/register
```json
{ "name": "Admin", "email": "admin@example.com", "password": "secret123" }
```
The first user becomes admin automatically. Then login from the UI.

---

## Suggested Roadmap (to learn as you build)

- **Day 1–2**: Run app, connect to MongoDB Atlas, create first admin.
- **Day 3–5**: Add 5–10 seeds, test search and low-stock filter.
- **Day 6–7**: Submit some enquiries, review admin list, change statuses.
- **Bonus**: Add pagination, CSV export, and phone/email validations.

## Presenting in College
Describe modules:
- Auth, Role-based access (Admin)
- Seeds Inventory (CRUD + stock thresholds)
- Enquiry Management (public form, admin review)
- Clean REST API + React dashboard
