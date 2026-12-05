# Lingua · ELT-111 Classroom

A cheerful, mobile-friendly classroom site for the ELT-111 English course. It is designed to be shared publicly and does not require an account, database, API token, or local PostgreSQL installation.

## What the site includes

- Home dashboard with weekly class times, course progress, and assignments
- Schedule, assignment filters, and short English practice ideas
- Responsive layout for phones and computers
- “Mark done” saves a visual progress state only in the current browser on the current device

This version uses fictional sample content. It does not collect student details or save progress to a shared server. Do not enter real student information. For instructor-managed content and shared submissions, add authentication and a properly secured database in a later version.

## Publish the site with Vercel

1. Open [vercel.com](https://vercel.com) and sign in with GitHub.
2. Choose **Add New → Project** and import `4hswnv6hp9-source/ELT-111-app`.
3. Keep the detected **Next.js** settings and select **Deploy**.
4. When deployment finishes, Vercel gives you a public `*.vercel.app` link. Share that link with visitors.

No environment variables or database setup are needed for this demo. New commits pushed to the repository’s `main` branch will be deployed automatically after the repository is connected to Vercel.

## For development

Requires Node.js 20+ and npm:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
