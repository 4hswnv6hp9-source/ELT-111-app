# ELT-111 Classroom App

A modern classroom web application for Uzbekistan Millat Umidi University's **ELT-111** course. It brings courses, schedules, assignments, announcements, resources, attendance, quizzes, and learner progress into one organized workspace.

## Features

- **Course dashboard** — overview of lessons, deadlines, announcements, and progress
- **Schedule** — lesson calendar with room, meeting-link, and time information
- **Assignments** — instructions, file submissions, due dates, and grading status
- **Announcements** — timely updates from instructors to students
- **Learning resources** — lectures, PDFs, handouts, slides, and external links
- **Attendance** — session check-in and attendance history
- **Quizzes** — timed or untimed assessments with instant feedback
- **Gradebook** — assignment scores and overall progress
- **Student profiles** — class and personal learning information
- **Discussion** — questions and threaded course conversations
- **Notifications** — reminders for lessons, submissions, and feedback
- **Responsive interface** — accessible on desktop, tablet, and mobile

## Suggested pages

- Home / student dashboard
- Course overview
- Schedule and calendar
- Announcements
- Lessons and learning materials
- Assignments
- Quiz center
- Attendance
- Gradebook
- Classmates
- Profile and settings

## Technology

The implementation may evolve, but this project is planned to use:

- React or Next.js for the web interface
- TypeScript for safer application code
- Tailwind CSS for responsive styling
- Node.js for the backend
- PostgreSQL or MongoDB for data storage
- GitHub Actions for automated checks and deployment

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm or pnpm
- Git

### Installation

```bash
git clone https://github.com/4hswnv6hp9-source/ELT-111-app.git
cd ELT-111-app
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Environment variables

Create a `.env.local` file and add configuration such:

```env
DATABASE_URL=your_database_connection_string
AUTH_SECRET=your_authentication_secret
NEXT_PUBLIC_APP_NAME=ELT-111 Classroom
```

Never commit real secrets or credentials.

## Project structure

```text
ELT-111-app/
├── app/              # Application pages and layouts
├── components/       # Reusable interface components
├── lib/              # Shared utilities and services
├── public/           # Static assets
├── tests/            # Unit and integration tests
└── README.md
```

## Development workflow

1. Create a branch for a feature or fix.
2. Write focused, readable code.
3. Run linting and tests.
4. Open a pull request describing the change.
5. Request review before merging.

## Contributing

Contributions are welcome. Before submitting changes:

- Keep the interface accessible and mobile-friendly
- Respect student privacy and data protection
- Add tests for meaningful behavior
- Update documentation when features change
- Avoid committing credentials or private university data

## License

MIT License. See `LICENSE` for details.
