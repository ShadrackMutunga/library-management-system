# 📚 Library Management System

## 🌐 Live Demo
- **Frontend:** [https://library-management-system-nine-blond.vercel.app](https://library-management-system-nine-blond.vercel.app)
- **Backend API:** [https://library-management-system-azbq.onrender.com](https://library-management-system-azbq.onrender.com)

*(Note: A free UptimeRobot monitor pings the backend every 5 minutes, preventing cold-start delays and keeping the API warm for instant responses.)*

## 📂 Required Documentation
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** — full deployment steps, env vars, and issues resolved for API + client.
- **[CONTRIBUTIONS.md](./CONTRIBUTIONS.md)** — individual contributions record.
- **[screenshots/](./screenshots/)** — UI screenshots of the live app.

## 📸 UI Screenshots
![Catalog](./screenshots/Catalog.png)
![Book Detail](./screenshots/book-detail.png)

## UN Sustainable Development Goal
**SDG 4: Quality Education** — This application democratizes access to knowledge by providing a digital platform for book borrowing, study space booking, and community reading lists, ensuring equitable access to educational resources.

## Features
- Book catalog with search and genre filtering
- User authentication (JWT) with role-based access (Patron/Librarian)
- Reading list with localStorage persistence
- Borrow request tracking with automated fine calculation
- Study space booking with server-side conflict detection
- Admin dashboard for librarians to manage requests and bookings
- **Advanced Feature:** Book Reviews & Star Ratings

## Tech Stack
- **Backend:** NestJS, Prisma ORM, PostgreSQL (Neon)
- **Frontend:** React, Vite, React Router, Axios
- - **Testing:** Jest (Unit Tests) + Manual End-to-End Verification

## 🧪 Testing & Coverage

Unit tests cover the riskiest logic (fine calculator, reviews, bookings). Run `npm run test` in the `api` folder to verify.

**Current Coverage:**
- Statements: 87.8%
- Branches: 80%
- Functions: 62.5%
- Lines: 84.84%

**Test Suites:** 3 passed (fine-calculator, reviews.service, bookings.service)
**Tests:** 6 passed

## Setup Instructions
1. Clone the repository
2. Navigate to the `api` folder: `cd api`
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env` and add your PostgreSQL connection string
5. Run migrations: `npx prisma migrate dev`
6. Seed the database: `npx ts-node prisma/seed.ts`
7. Start the backend: `npm run start:dev`
8. In a new terminal, go to `cd ../client`, run `npm install`, then `npm run dev`

---

## Reflection & Lessons Learned

### Schema Decisions
Book references Genre via a `genreId` foreign key rather than embedding the genre name directly, because many books share one genre and genres are managed independently (renaming a genre should not require updating every book). 

User stores a `role` field using a `Role` enum so Postgres and TypeScript both reject any value other than PATRON or LIBRARIAN.

### Prisma vs. Document Database Modeling
One thing that felt different modeling in Prisma compared to a document database (like MongoDB) is the strict enforcement of relationships and types. In a document database, you might just store a genre as a string inside the book object. In Prisma/SQL, you must explicitly define the foreign key (`genreId`), the relation (`@relation`), and ensure the referenced record exists. This requires more upfront planning but prevents orphaned data and ensures strict data integrity.