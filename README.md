# use-neo

> A modern people onboarding, booking, and profiles platform.

## Status

The landing, onboarding, bookings and profiles screens are built. They use placeholder content for now: the database schema is ready, but the pages don't read from it yet, and there is no sign-in.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Vanilla CSS (custom design system) |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js (installed, not connected yet) |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Create .env with your PostgreSQL address
#    DATABASE_URL="postgresql://user:password@localhost:5432/use_neo"

# 3. Push schema to DB
npx prisma db push

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/
    page.tsx           # Landing page
    onboarding/        # Onboarding flow
    bookings/          # Booking management
    profiles/          # People directory
    globals.css        # Design system
  lib/
    prisma.ts          # Prisma singleton
    utils.ts           # Utility functions
prisma/
  schema.prisma        # DB schema (User, Profile, Booking, Onboarding)
```

## Modules

- **Onboarding** – Multi-step guided onboarding flow for new people
- **Bookings** – Schedule and manage appointments/sessions
- **Profiles** – Rich people directory with professional details
