import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeApiRequest } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const assignmentInput = z.object({
  courseId: z.string().min(1),
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().max(5000).default(""),
  dueAt: z.string().datetime({ offset: true }),
  points: z.number().int().min(1).max(1000).default(100),
});

export async function GET(request: Request) {
  const denied = authorizeApiRequest(request);
  if (denied) return denied;
  const { searchParams } = new URL(request.url);
  const courseId = searchParams.get("courseId");

  try {
    const assignments = await prisma.assignment.findMany({
      where: courseId ? { courseId } : undefined,
      orderBy: { dueAt: "asc" },
      select: {
        id: true,
        courseId: true,
        title: true,
        description: true,
        dueAt: true,
        points: true,
        createdAt: true,
        _count: { select: { submissions: true } },
      },
    });
    return NextResponse.json({ assignments });
  } catch {
    return NextResponse.json({ error: "Could not load assignments." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const denied = authorizeApiRequest(request);
  if (denied) return denied;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }
  const parsed = assignmentInput.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid assignment fields.", details: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const assignment = await prisma.assignment.create({
      data: { ...parsed.data, dueAt: new Date(parsed.data.dueAt) },
      select: { id: true, courseId: true, title: true, description: true, dueAt: true, points: true, createdAt: true },
    });
    return NextResponse.json({ assignment }, { status: 201 });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2003") {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "An assignment with that title already exists for the course." }, { status: 409 });
    }
    return NextResponse.json({ error: "Could not create assignment." }, { status: 500 });
  }
}
