# Mini LMS — Learning Management System

A full-stack EdTech application that enables students to discover courses, enroll, access lessons, complete assessments and track learning progress. Administrators manage course content, quizzes and platform statistics.

**Status:** Feature implementation and local testing complete (as reported by the developer). Production deployment pending.

## Features

| Administrator | Student |
|---|---|
| Manage courses and their publication lifecycle | Browse and search the course catalog |
| Create, edit and delete lessons | Enroll in courses and access learning content |
| Manage quizzes and MCQ questions | Complete lessons and track progress |
| View enrollment and course statistics | Submit quizzes and review results |
| Access administrator dashboard | Access personal learning dashboard |

The schema also defines `INSTRUCTOR`, but current administrative routes require `ADMIN`; a separate instructor workflow is not implemented.

The frontend includes reusable UI components, light/dark theme management, animated transitions, loading indicators, empty states, pagination and dashboard charts.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Framer Motion, React Router, Axios |
| Visualization | Recharts |
| Backend | Node.js, Express 5, JavaScript ES modules |
| Database | PostgreSQL |
| ORM | Prisma 7.10.x, PostgreSQL driver adapter |
| Authentication | JSON Web Tokens, bcryptjs, cookie-parser |
| Validation and security | Zod, Helmet, CORS, express-rate-limit |
| Development | npm, Nodemon, Prisma Studio, Git |

## Architecture

```text
React frontend → Axios → Express API
                          ↓
                  Authentication / authorization
                          ↓
                  Controllers → Services
                          ↓
                  Prisma Client → PostgreSQL
```

The backend separates routing, request handling, business logic, middleware, validation and database access. The frontend separates pages, API clients, reusable components, hooks and application contexts.

## Project structure

```text
mini-lms/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── generated/       # Generated Prisma client
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── server.js
│   ├── .env.example
│   ├── prisma7.config.ts
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── docs/
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 22.22.0 or a compatible newer release (native TypeScript support is needed for the generated Prisma client).
- npm, Git and a running PostgreSQL instance.
- Optional: pgAdmin or Prisma Studio for database inspection.

## Local setup

From the repository root:

```bash
cd backend
npm install
cp .env.example .env
```

Create the database using pgAdmin or PostgreSQL CLI:

```bash
createdb -U postgres lms_db
```

Update `.env` with your database credentials, JWT secrets and initial administrator details.

### Backend environment variables

```dotenv
PORT=5001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/lms_db?schema=public"
JWT_ACCESS_SECRET=YOUR_ACCESS_TOKEN_SECRET
JWT_REFRESH_SECRET=YOUR_REFRESH_TOKEN_SECRET
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
ADMIN_NAME="LMS Administrator"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD=YOUR_STRONG_ADMIN_PASSWORD
```

| Variable | Purpose |
|---|---|
| PORT | HTTP listening port; code defaults to 5000 if unset |
| NODE_ENV | Runtime environment |
| FRONTEND_URL | Allowed frontend CORS origin |
| DATABASE_URL | PostgreSQL connection string |
| JWT_ACCESS_SECRET | Access token signing and verification secret |
| JWT_REFRESH_SECRET | Refresh token signing and verification secret |
| JWT_ACCESS_EXPIRES_IN | Access token lifetime |
| JWT_REFRESH_EXPIRES_IN | Refresh token lifetime |
| ADMIN_NAME | Initial administrator name |
| ADMIN_EMAIL | Initial administrator email |
| ADMIN_PASSWORD | Initial administrator password |

Token lifetimes shown are recommended examples. Generate separate secrets with `openssl rand -hex 64` (run twice). Never commit real credentials. Legacy `CLIENT_URL` and `JWT_SECRET` are not used by the supplied server and JWT utility; check remaining code before removing them.

### Database migrations and administrator seed

The project uses a custom Prisma configuration filename. Pass it explicitly to Prisma CLI commands:

```bash
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
npm run db:seed
npm run dev
```

The seed script creates an administrator with a bcrypt-hashed password (cost 12). If the email already exists, it updates the name and role, but does not reset the password. Use a dedicated administrator email; seeding an existing student email would promote that account.

### Frontend setup

In another terminal, from the repository root:

```bash
cd frontend
npm install
```

Create `frontend/.env` with the following proposed configuration:

```dotenv
VITE_API_URL=http://localhost:5001/api
```

Confirm whether `src/api/axios.js` appends `/api` itself; if it does, use `http://localhost:5001` instead. The environment variable name is confirmed, but the Axios implementation was not supplied.

```bash
npm run dev
```

| Service | Local URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5001 |
| Health check | http://localhost:5001/api/health |

The health endpoint executes a database query and returns HTTP 200 when successful or 500 when the database connection fails.

## Database design

| Model | Responsibility |
|---|---|
| User | Identity, unique email, password hash and role |
| Course | Course metadata, instructor, level and publication status |
| Lesson | Ordered course content and optional video URL |
| Enrollment | Student-course membership and status |
| LessonProgress | Per-student lesson completion |
| Quiz | Course assessment and marks |
| Question | MCQ options, correct option and marks |
| QuizAttempt | Submitted assessment score and total marks |
| QuizAnswer | Selected option, correctness and awarded marks |
| RefreshSession | Unique token hash, user and expiry |

Enums: `UserRole` (ADMIN, INSTRUCTOR, STUDENT); `CourseStatus` (DRAFT, PUBLISHED, ARCHIVED); `EnrollmentStatus` (ACTIVE, COMPLETED, CANCELLED); `CourseLevel` (BEGINNER, INTERMEDIATE, ADVANCED, ALL_LEVELS).

```mermaid
erDiagram
    User ||--o{ Course : owns
    User ||--o{ Enrollment : has
    Course ||--o{ Enrollment : receives
    Course ||--o{ Lesson : contains
    User ||--o{ LessonProgress : tracks
    Lesson ||--o{ LessonProgress : records
    Course ||--o{ Quiz : contains
    Quiz ||--o{ Question : contains
    User ||--o{ QuizAttempt : submits
    Quiz ||--o{ QuizAttempt : receives
    QuizAttempt ||--o{ QuizAnswer : contains
    Question ||--o{ QuizAnswer : references
    User ||--o{ RefreshSession : has
```

Unique constraints prevent duplicate emails, duplicate enrollments, duplicate lesson order within a course, duplicate progress records, duplicate answers within an attempt and duplicate refresh token hashes. Foreign keys and cascading deletion rules preserve relational integrity. Course deletion through the API archives the course instead of physically deleting it.

## API reference

Paths below are relative to the backend origin. Protected routes require authentication; role restrictions are shown as declared in the routers. Additional service-level restrictions may apply.

### System and authentication

| Method | Endpoint | Access / purpose |
|---|---|---|
| GET | `/` | Public; API status |
| GET | `/api/health` | Public; database health |
| POST | `/api/auth/register` | Public; register |
| POST | `/api/auth/login` | Public; login |
| POST | `/api/auth/refresh` | Refresh session flow |
| POST | `/api/auth/logout` | Logout flow |
| GET | `/api/auth/me` | Authenticated; current user |
| GET | `/api/auth/admin-check` | Admin; access check |

### Courses

| Method | Endpoint | Access / purpose |
|---|---|---|
| GET | `/api/courses` | Authenticated; catalog |
| GET | `/api/courses/categories` | Authenticated; categories |
| GET | `/api/courses/:id` | Authenticated; course details |
| GET | `/api/courses/admin` | Admin; manage courses |
| GET | `/api/courses/admin/stats` | Admin; statistics |
| GET | `/api/courses/admin/:id` | Admin; course details |
| POST | `/api/courses` | Admin; create |
| PATCH | `/api/courses/:id` | Admin; update |
| PATCH | `/api/courses/:id/publish` | Admin; publish |
| PATCH | `/api/courses/:id/unpublish` | Admin; unpublish |
| PATCH | `/api/courses/:id/restore` | Admin; restore |
| DELETE | `/api/courses/:id` | Admin; archive |

### Enrollment, lessons and progress

| Method | Endpoint | Access / purpose |
|---|---|---|
| GET | `/api/enrollments/me` | Student; own enrollments |
| GET | `/api/enrollments/:courseId/status` | Student; enrollment status |
| POST | `/api/enrollments/:courseId` | Student; enroll |
| GET | `/api/courses/:courseId/lessons` | Authenticated with course access; list lessons |
| GET | `/api/courses/:courseId/lessons/:lessonId` | Authenticated with course access; lesson details |
| POST | `/api/courses/:courseId/lessons` | Admin; create lesson |
| PATCH | `/api/courses/:courseId/lessons/:lessonId` | Admin; update lesson |
| DELETE | `/api/courses/:courseId/lessons/:lessonId` | Admin; delete lesson |
| GET | `/api/progress/:courseId` | Student with course access; progress |
| POST | `/api/progress/:courseId/lessons/:lessonId/complete` | Student with course access; complete lesson |

### Quizzes and assessments

| Method | Endpoint | Access / purpose |
|---|---|---|
| POST | `/api/quizzes/admin/courses/:courseId` | Admin; create quiz |
| GET | `/api/quizzes/admin/courses/:courseId` | Admin; list course quizzes |
| GET | `/api/quizzes/admin/:quizId` | Admin; quiz details |
| PATCH | `/api/quizzes/admin/:quizId` | Admin; update quiz |
| DELETE | `/api/quizzes/admin/:quizId` | Admin; delete quiz |
| POST | `/api/quizzes/admin/:quizId/questions` | Admin; add question |
| PATCH | `/api/quizzes/admin/:quizId/questions/:questionId` | Admin; update question |
| DELETE | `/api/quizzes/admin/:quizId/questions/:questionId` | Admin; delete question |
| GET | `/api/quizzes/courses/:courseId` | Student; course quizzes |
| GET | `/api/quizzes/:quizId` | Student; quiz details |
| POST | `/api/quizzes/:quizId/submit` | Student; submit quiz |
| GET | `/api/quizzes/:quizId/attempts` | Student; quiz attempts |
| GET | `/api/quizzes/attempts/:attemptId` | Student; attempt result |

### Dashboards

| Method | Endpoint | Access / purpose |
|---|---|---|
| GET | `/api/dashboard/student` | Student; personal statistics |
| GET | `/api/dashboard/admin` | Admin; platform statistics |

## Authentication and security

- Separate HS256 access and refresh JWTs, with distinct secrets and expiration settings.
- Refresh tokens include unique JWT IDs; the schema supports hashed refresh session storage and expiration.
- bcryptjs password hashing; administrator seed uses cost 12.
- Authentication and role middleware protect restricted APIs.
- Course-access middleware protects lesson reading and progress endpoints.
- Zod validation middleware is explicitly applied to registration, login and lesson creation/update routes.
- Helmet security headers and credential-enabled CORS configured with `FRONTEND_URL`.
- Registration and login share a rate limiter of 20 requests per 15 minutes.
- Central error middleware and JSON 404 fallback for unknown routes.

Before production, verify refresh-cookie flags, token rotation/revocation, quiz enrollment and attempt ownership checks, proxy trust configuration, and that correct answers are not exposed before submission. These details require controller/service inspection.

## Application workflows

**Administrator:** Sign in → create a course → add ordered lessons and quizzes → add MCQ questions → publish course → monitor dashboard statistics.

**Student:** Register or sign in → browse courses → enroll → access lessons → mark lessons complete → attempt quizzes → review results and dashboard progress.

## Testing and mandatory validations

Local testing is reported complete by the developer. The following checklist documents the intended acceptance coverage; automated test results were not supplied.

- [x] Mandatory validation testing: duplicate registration, invalid credentials, duplicate enrollment and invalid inputs.
- [x] Authorization testing: protected routes, admin restrictions and enrolled-student access.
- [x] API error response testing.
- [x] Frontend flow testing across authentication, courses, enrollment, lessons, quizzes and dashboards.
- [x] Loading and empty state components implemented.
- [ ] Production smoke testing.

Recommended production regression checks include unauthorized access, invalid identifiers, cross-user quiz attempt access, repeated lesson completion, score calculation, expired sessions and database failures.

## Backend scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start Nodemon development server |
| `npm start` | Start Node.js server |
| `npm run db:migrate` | Run development migrations |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:seed` | Seed administrator |
| `npm run db:studio` | Open Prisma Studio |

Because the config is named `prisma7.config.ts`, use `npm run db:migrate -- --config prisma7.config.ts`, `npm run db:generate -- --config prisma7.config.ts` and `npm run db:studio -- --config prisma7.config.ts` if using these scripts. Do not use development migrations against production.

## Production deployment

Deployment is pending. The following is a provider-independent deployment plan.

1. Provision a managed PostgreSQL database and configure its connection URL and required TLS settings.
2. Configure backend environment variables on the hosting platform: `NODE_ENV=production`, database URL, separate JWT secrets, token lifetimes and the exact deployed frontend origin. Use the hosting platform's assigned `PORT` where applicable.
3. Install backend dependencies (including Prisma CLI during build/release), generate the client and apply committed migrations:

   ```bash
   npm ci
   npx prisma generate --config prisma7.config.ts
   npx prisma migrate deploy --config prisma7.config.ts
   ```

   Use `npm install` if no lockfile is available; commit the lockfile for reproducible builds. Run migrations as a controlled release step, not on every replica startup.
4. Seed the administrator once using secure environment variables and `npm run db:seed`. Start the backend with `npm start`.
5. Set the frontend `VITE_API_URL` to the deployed backend API base (confirm the `/api` suffix in Axios). Vite variables are public and embedded at build time; never store secrets in them.
6. Build the frontend with `npm ci` and `npm run build` (verify the build script in frontend/package.json). Deploy the Vite output, normally `dist/`, to a static host. Configure SPA fallback to `index.html` for client-side routes.
7. Verify HTTPS, CORS, credentialed requests and refresh cookies. Prefer same-site frontend/backend domains; cross-site cookies may require `SameSite=None; Secure` and can be blocked by browsers. Review cookie settings and CSRF protections before release.
8. Check `/api/health`, registration, login, refresh, logout, role restrictions, enrollment, lessons, quiz submissions and both dashboards on deployed URLs.

## Troubleshooting

| Problem | Suggested check |
|---|---|
| Database connection failure | Verify PostgreSQL is running, credentials, URL and TLS settings |
| Prisma configuration not found | Pass `--config prisma7.config.ts` |
| Generated Prisma client missing | Run Prisma generate before starting or seeding |
| CORS error | Match FRONTEND_URL to the actual frontend origin and verify credentials settings |
| API 404 | Check Axios base URL and avoid missing or duplicated `/api` |
| Login or refresh failure | Verify both JWT secrets, expiry settings, cookies and session records |
| Admin login fails after reseeding | Existing admin password is not changed by seed |
| Frontend refresh returns hosting 404 | Configure SPA fallback |

## Development roadmap

- [x] Phase 1 — Project initialization and database setup
- [x] Phase 2 — Authentication and authorization
- [x] Phase 3 — Course management
- [x] Phase 4 — Enrollment, lessons and progress
- [x] Phase 5 — Quizzes and assessments
- [x] Phase 6 — Dashboards and UI integration
- [ ] Phase 7 — Production deployment and verification (local testing complete; documentation prepared)

## Future enhancements

Potential improvements include automated integration and end-to-end tests, dedicated instructor permissions, password recovery, email verification, accessibility auditing, course certificates, monitoring and CI/CD.
