# Cute Habit Tracker

A React + Vite MVP for creating a simple unique-ID account, defining daily habit goals, logging minutes, earning sticker statuses, and reviewing progress on calendar and weekly views.

## Run Locally

```bash
npm install
npm run dev
```

## Current Persistence

This version stores users, habits, and logs in browser storage so the app works without hosted credentials. Passwords are salted and hashed with the browser Web Crypto API before storage; raw passwords are not stored.

The data layer is isolated in `src/lib/storage.js` and `src/lib/auth.js`, so replacing the local adapter with Supabase calls is the intended next step once `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are available.

## Supabase

The planned Supabase table schema is in `supabase/schema.sql`. Copy `.env.example` to `.env` and fill in the Supabase variables before wiring live database calls.

