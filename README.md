# Mini LMS

A full-stack Learning Management System built using React, Node.js, Express, PostgreSQL, and Prisma ORM.

## Features

- User authentication and role-based authorization
- Course management
- Lesson management
- Student enrollment
- Learning progress tracking
- Quiz and assessment management
- Student and administrator dashboards

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma 7 |
| Authentication | JWT, bcrypt |
| Validation | Zod |

## Project Structure

```text
mini-lms/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   └── server.js
│   ├── .env.example
│   ├── prisma7.config.ts
│   └── package.json
├── frontend/
├── docs/
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 22.22.0 or a compatible newer version
- npm
- PostgreSQL
- Git

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Create a PostgreSQL database named `lms_db` and configure the environment variables.

```bash
npx prisma migrate deploy
npx prisma generate
npm run db:seed
npm run dev
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Development URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5001
- Health Check: http://localhost:5001/api/health

## Development Roadmap

- [x] Phase 1 — Project initialization and database setup
- [ ] Phase 2 — Authentication and authorization
- [ ] Phase 3 — Course and lesson management
- [ ] Phase 4 — Student enrollment and learning progress
- [ ] Phase 5 — Quiz and assessment management
- [ ] Phase 6 — Dashboards and UI integration
- [ ] Phase 7 — Testing and deployment

## Status

Under active development.