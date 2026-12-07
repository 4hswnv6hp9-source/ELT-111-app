# Lingua · ELT-111 Classroom

A cheerful learning space for English practice: student checklist, a curated knowledge library, writing tips, speaking practice and a password-protected admin area. No accounts or database are needed for the student demo; learning progress stays in each browser.

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Configure private admin access

Set `ADMIN_PASSWORD` on the server to a unique, strong secret with at least 16 characters. Never put it in client-side code or commit it to GitHub.

For local development, create `.env.local` in the project root (this file should remain untracked) and add:

```dotenv
ADMIN_PASSWORD="use-a-unique-secret-of-at-least-16-characters"
```

Restart the development server, then open http://localhost:3000/admin. On Vercel, add `ADMIN_PASSWORD` under **Project → Settings → Environment Variables**, redeploy, then use `/admin`.

The admin route is checked on the server and uses a 12-hour, HttpOnly, SameSite cookie. This is a small single-owner demo gate, not a full user-management system; use a long random secret, HTTPS, and do not share it. There is no password recovery flow.

## What is and is not shared

- Student checklist and admin-added resource drafts are stored in that browser's local storage; they do not sync to another device or another student's browser.
- The built-in knowledge library is public and ships with the app. It has original study notes and links to external learning resources; verify third-party terms and citation requirements before using them in coursework.
- To publish new admin-curated resources to every student, add them to `lib/learning-library.ts` and deploy, or connect a properly secured database/CMS. Local browser storage is not a shared classroom backend.
- The writing helper is a small rule-of-thumb practice aid, not a comprehensive grammar checker or AI tutor.

## Build and type-check

```bash
npm run typecheck
npm run build
```
