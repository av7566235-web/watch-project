# Architecture

ANISEK is organized as a modular Next.js SaaS application.

## Layers

- Presentation: App Router pages, server components, and reusable UI components
- Application: route handlers for CRUD, generation, exports, payments, and webhooks
- Domain: marketing package generation utilities in `lib/ai.ts`
- Persistence: Prisma models for users, clients, intakes, and generated packages
- Integrations: NextAuth, Stripe, PDF, DOCX

## Security Notes

- All dashboard API routes require a valid session.
- Client records are scoped to the authenticated owner.
- Admin routes validate `role === ADMIN`.
- Stripe webhooks verify signatures before updating subscriptions.
- Secrets are read from environment variables only.

## Data Model

Users own clients. Clients can have intake submissions and generated marketing packages. Packages persist generated JSON content for export and later review.
