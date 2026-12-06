# Deployment

## 🌐 Live URLs
- **Frontend:** https://library-management-system-nine-blond.vercel.app
- **Backend API:** https://library-management-system-azbq.onrender.com

*(Note: The free-tier backend may take ~50 seconds to wake up on the first request due to Render/Neon spin-down.)*

## Backend (Render)
- **Platform:** Render
- **Root Directory:** `api`
- **Build Command:** `npm install && npx prisma generate && npx tsc`
- **Start Command:** `npx prisma migrate deploy && node dist/src/main.js`
- **Environment Variables:**
  - `DATABASE_URL` — Neon PostgreSQL connection string
  - `JWT_SECRET` — secret for JWT signing

## Frontend (Vercel)
- **Platform:** Vercel
- **Root Directory:** `client`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL` — set to `https://library-management-system-azbq.onrender.com`

## Issues Resolved
- Ensured `npx prisma generate` runs during the build step to prevent startup crashes.
- Used `npx tsc` instead of `nest build` to avoid NestJS CLI version conflicts on Render.
- Configured CORS in `main.ts` to allow requests from the deployed frontend URL.
- Aligned `@nestjs/passport`, `@nestjs/jwt`, and `@nestjs/platform-express` versions to NestJS 10 to resolve peer dependency conflicts.
- Fixed `tsconfig.json` output path so `dist/src/main.js` is correctly located by the start command.