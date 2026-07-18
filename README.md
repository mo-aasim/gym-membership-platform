# ZIM Fitness — Gym Membership Platform

A full-stack gym membership web app: browse plans, register/login, and "purchase" membership plans with Stripe (test mode). The member dashboard visualizes spending with **Recharts** and the UI ships with a working light/dark theme.

> **Stack:** React 18 + TypeScript (Vite) · Express + TypeScript · Prisma ORM · SQLite (dev) / PostgreSQL (prod) · JWT + bcrypt · Zod · Tailwind CSS · Recharts

## Features
- 🔐 **JWT auth** with bcrypt-hashed passwords
- 💪 **Membership plans** served from the database
- 💳 Plan purchase via **Stripe Payment Intents** (test mode)
- 📊 Member **dashboard** with Recharts bar + pie charts of spend
- 🧮 Built-in **BMI calculator**
- ✨ Animated stat counters, testimonials, "Most Popular" plan badge
- 🌗 Working **light/dark theme** toggle (persisted to `localStorage`)
- ✅ Zod validation, centralized error handling, integration tests

## Architecture
```
gym-app/
├── backend/   Express + TS + Prisma  (port 4001)
└── frontend/  React + TS + Vite + Tailwind + Recharts (port 5174)
```

## Getting Started
```bash
npm install
npm run install:all
cp backend/.env.example backend/.env
npm run setup          # prisma migrate + seed
npm run dev            # starts backend + frontend
```
Open **http://localhost:5174**

### Manual
```bash
# Backend
cd backend && npm install && npx prisma migrate dev && npm run prisma:seed && npm run dev
# Frontend
cd frontend && npm install && npm run dev
```

## API
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Register → JWT |
| POST | `/api/auth/login` | No | Login → JWT |
| GET | `/api/plans` | No | List plans |
| POST | `/api/orders/purchase` | Yes | Stripe PaymentIntent |
| POST | `/api/orders/confirm` | Yes | Record purchase |
| GET | `/api/orders` | Yes | Order history |

## Testing
```bash
npm test
```

## Notes
- Stripe test mode only; add `STRIPE_SECRET_KEY` to `.env` to enable purchases.
- Swap `DATABASE_URL` to Postgres for production.
