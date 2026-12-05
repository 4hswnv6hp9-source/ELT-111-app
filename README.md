# ELT-111 Classroom App

A responsive classroom dashboard for Uzbekistan Millat Umidi University's ELT-111 English course. The repository includes a frontend demo and an initial PostgreSQL backend foundation. Use only invented demo data until authentication and access controls are completed.

## Frontend demo

- Dashboard with course summary, progress, announcements, and upcoming classes
- Schedule view with sample weekly lessons
- Assignments view with filters and a local-only submission interaction
- Responsive layout with mobile navigation

## Backend foundation

- PostgreSQL data model for users, courses, enrollments, lessons, assignments, submissions, announcements, and attendance
- Prisma migrations and seed commands
- Health-check route at `GET /api/health`
- Token-protected assignment API: `GET` and `POST /api/assignments`
- Zod input validation and safe response field selection

The API token is a temporary server-to-server safeguard, not user login or role-based authorization. Never put it in browser code or expose it to students. Before public deployment or real student information, implement individual authentication, course-membership checks, instructor permissions, and audit logging. The current assignment submission button remains frontend-only and does not create database submissions.

## Requirements

- Node.js 20 or newer
- npm
- PostgreSQL 14 or newer running locally

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local database (example using the PostgreSQL CLI):

   ```bash
   createdb elt111
   ```

3. Configure environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Set `DATABASE_URL` to match your local PostgreSQL username/password and database. Generate a long API token with `openssl rand -hex 32` and set `CLASSROOM_API_TOKEN` in `.env.local`.

4. Generate the Prisma client, create the schema, and load invented sample data:

   ```bash
   npm run db:generate
   npm run db:migrate -- --name init
   npm run db:seed
   ```

5. Start the app:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000). Check database connectivity at [http://localhost:3000/api/health](http://localhost:3000/api/health).

## Assignment API (trusted local/server tools only)

List assignments:

```bash
curl http://localhost:3000/api/assignments \\
  -H "Authorization: Bearer $CLASSROOM_API_TOKEN"
```

Create an assignment:

```bash
curl -X POST http://localhost:3000/api/assignments \\
  -H "Authorization: Bearer $CLASSROOM_API_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"courseId":"YOUR_COURSE_ID","title":"Reading reflection","description":"Write a short reflection.","dueAt":"2026-12-20T23:59:00Z","points":20}'
```

The API is intentionally not wired to the public frontend until per-user authentication and authorization are in place.

## Useful commands

```bash
npm run typecheck
npm run build
npm run db:studio
```

## Next backend milestones

1. Add individual sign-in, secure sessions, and student/instructor role enforcement.
2. Add membership-scoped endpoints for submissions, grades, attendance, and announcements.
3. Connect the UI to authenticated endpoints and persist submission workflows.
4. Add integration tests and deployment configuration.

Do not commit `.env.local`, secrets, credentials, or real student data.
