import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const instructor = await prisma.user.upsert({
    where: { email: "instructor@elt111.example" },
    update: {},
    create: { name: "Demo Instructor", email: "instructor@elt111.example", role: UserRole.INSTRUCTOR },
  });
  const student = await prisma.user.upsert({
    where: { email: "student@elt111.example" },
    update: {},
    create: { name: "Demo Student", email: "student@elt111.example", role: UserRole.STUDENT },
  });
  const course = await prisma.course.upsert({
    where: { code: "ELT-111" },
    update: {},
    create: {
      code: "ELT-111",
      title: "English Language Course",
      description: "Sample course data for local development.",
    },
  });

  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: student.id, courseId: course.id } },
    update: {},
    create: { userId: student.id, courseId: course.id },
  });

  const lessons = [
    { title: "Academic English: Reading", startsAt: "2026-12-08T09:00:00+05:00", endsAt: "2026-12-08T10:30:00+05:00", location: "Room B204" },
    { title: "English Grammar in Use", startsAt: "2026-12-09T11:00:00+05:00", endsAt: "2026-12-09T12:30:00+05:00", location: "Room A108" },
    { title: "Speaking & Communication", startsAt: "2026-12-11T09:00:00+05:00", endsAt: "2026-12-11T10:30:00+05:00", location: "Language Lab 2" },
  ];
  for (const lesson of lessons) {
    const { title, ...details } = lesson;
    await prisma.lesson.upsert({
      where: { id: `${course.id}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` },
      update: { ...details, startsAt: new Date(details.startsAt), endsAt: new Date(details.endsAt) },
      create: { id: `${course.id}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, courseId: course.id, title, ...details, startsAt: new Date(details.startsAt), endsAt: new Date(details.endsAt) },
    });
  }

  await prisma.assignment.upsert({
    where: { courseId_title: { courseId: course.id, title: "A short reflection on language learning" } },
    update: {},
    create: {
      courseId: course.id,
      title: "A short reflection on language learning",
      description: "Write a short reflection about a language-learning strategy that has helped you.",
      dueAt: new Date("2026-12-06T23:59:00+05:00"),
      points: 20,
    },
  });

  await prisma.announcement.upsert({
    where: { id: `${course.id}-welcome` },
    update: {},
    create: {
      id: `${course.id}-welcome`,
      courseId: course.id,
      title: "Welcome to ELT-111!",
      body: "Check the weekly schedule and bring your course notebook to the next class.",
    },
  });

  console.info(`Seeded ${course.code} with demo instructor ${instructor.email} and student ${student.email}.`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
