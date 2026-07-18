# ZIM Fitness — Gym Membership Platform

A full-stack gym membership web app: browse plans, register/login, and "purchase"
membership plans with Stripe (test mode). The member dashboard visualizes spending
with **Recharts**. Built with **React + TypeScript** (frontend) and **Express +
TypeScript + Prisma** (backend).

## Features
- JWT auth with **bcrypt**-hashed passwords
- Membership plans served from the database
- Plan purchase via **Stripe Payment Intents** (test mode)
- Member dashboard with **Recharts** bar + pie charts of spend
- Light/Dark theme toggle (persisted to `localStorage`)
- Zod validation, centralized error handling, integration tests

## Tech Stack
| Layer | Choice |
|-------|--------|
| Frontend | React 18 + TypeScript + Vite + Recharts |
| API | Express 4 + TypeScript |
| ORM | Prisma |
| DB (dev) | SQLite |
| Auth | JWT + bcryptjs |
| Payments | Stripe (test keys) |
| Validation | Zod |
| Tests | Vitest + Supertest |

## Setup
```bash
# Backend
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run prisma:seed
npm run dev            # :4001

# Frontend
cd frontend
npm install
npm run dev            # :5174 (proxies /api -> :4001)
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

## Notes
- Stripe runs in **test mode**; no real charges. Without a key, purchase returns 503.
- Swap `DATABASE_URL` to Postgres for production.
