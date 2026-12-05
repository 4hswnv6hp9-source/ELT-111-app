# ELT-111 Classroom App

A responsive starter classroom dashboard for Uzbekistan Millat Umidi University's ELT-111 English course. The current version is a front-end demo with sample course data; it does not yet include authentication, a database, or real student records.

## What works now

- Dashboard with course summary, progress, announcements, and upcoming classes
- Schedule view with sample weekly lessons
- Assignments view with filters and a local "Mark submitted" interaction
- Responsive layout with mobile navigation
- Accessible labels and keyboard focus styles

All displayed dates, course metrics, assignments, and student information are illustrative demo content. The assignment interaction only changes local browser state and is not saved to a server.

## Technology

- Next.js App Router and React
- TypeScript
- Tailwind CSS (with custom responsive component styles)
- Lucide icons

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
git clone https://github.com/4hswnv6hp9-source/ELT-111-app.git
cd ELT-111-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run typecheck
npm run build
```

## Project structure

```text
app/
  globals.css   Responsive styles
  layout.tsx    Root layout and page metadata
  page.tsx      Dashboard, schedule, and assignment demo
```

## Next steps

1. Replace demo content with instructor-managed course data.
2. Add secure authentication and role-based access.
3. Connect a database and persist assignment submissions.
4. Add tests, accessibility checks, and deployment configuration.

Do not add real student data or secrets to this public demo repository.
