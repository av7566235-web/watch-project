# ANISEK AI Marketing Manager

ANISEK AI Marketing Manager is a production-ready SaaS starter for creating complete social media marketing packages for small businesses, creators, startups, and agencies.

## Features

- Authentication with NextAuth and credentials login
- Client management and business intake
- AI-style strategy, 30-day calendar, caption, reel script, and image prompt generators
- PDF and DOCX package exports
- Stripe checkout and webhook subscription handling
- Admin dashboard for users, plans, clients, and package volume
- Prisma/PostgreSQL data layer
- Mobile-responsive dashboard with an Apple + Stripe inspired interface
- Docker support and deployment notes

## Quick Start

1. Copy `.env.example` to `.env` and fill in secrets.
2. Start PostgreSQL with `docker compose up postgres`.
3. Install dependencies with `npm install`.
4. Run `npm run db:migrate`.
5. Run `npm run db:seed`.
6. Start the app with `npm run dev`.

Demo admin credentials after seeding:

- Email: `admin@anisek.ai`
- Password: `password123`

## Environment Variables

See `.env.example` for all required values. Stripe price IDs are optional for local UI testing but required for checkout.

## AI Provider

The current generator layer ships with deterministic production-safe templates so the app works without network access. To connect a real model, replace `lib/ai.ts` with calls to your preferred provider and keep the returned JSON shapes unchanged.

## Deployment

Recommended deployment:

- App: Vercel, Render, Fly.io, or AWS ECS
- Database: Neon, Supabase Postgres, Railway Postgres, RDS, or Cloud SQL
- Payments: Stripe hosted Checkout and webhook endpoint at `/api/stripe/webhook`

Before deploying:

1. Set `NEXTAUTH_URL` to the public app URL.
2. Set a strong `NEXTAUTH_SECRET`.
3. Add Stripe keys and price IDs.
4. Run `prisma migrate deploy`.
5. Configure the Stripe webhook signing secret.

## Repository Structure

- `app/` - Next.js App Router pages and route handlers
- `components/` - Shared UI and dashboard components
- `lib/` - Auth, Prisma, AI generation, export, Stripe, and utility modules
- `prisma/` - Database schema and seed data
- `docs/` - Architecture and deployment details
