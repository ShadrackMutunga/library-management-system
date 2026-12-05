# Deployment Guide

## Backend (NestJS + Prisma)
- **Platform:** Render (or your chosen host)
- **Build Command:** `npm install && npx prisma generate && nest build`
- **Start Command:** `npx prisma migrate deploy && node dist/main.js`
- **Environment Variables:** `DATABASE_URL`, `JWT_SECRET`

## Frontend (React + Vite)
- **Platform:** Vercel (or your chosen host)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** `VITE_API_URL` (pointing to the deployed backend URL)

## Issues Resolved
- Ensured `npx prisma generate` runs during the build step to prevent startup crashes.
- Configured CORS in `main.ts` to allow requests from the deployed frontend URL.