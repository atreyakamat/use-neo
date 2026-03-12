# use-neo

> A modern people onboarding, booking, and profiles platform.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Vanilla CSS (custom design system) |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and fill in your values
cp .env.example .env.local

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
