import { NextResponse } from "next/server";

const assignments = [
  { title: "A short reflection on language learning", course: "Writing · Unit 4", due: "Due tomorrow", status: "Due soon" },
  { title: "Vocabulary practice: education", course: "Vocabulary · Unit 3", due: "Dec 10", status: "Upcoming" },
  { title: "Listening journal — week 5", course: "Listening · Unit 5", due: "Submitted Nov 30", status: "Submitted" },
];

export function GET() {
  return NextResponse.json({ assignments, note: "Illustrative demo content; personal progress is stored only in your browser." });
}

export function POST() {
  return NextResponse.json({ error: "Assignment submission is a local demo interaction and is not saved to a shared server." }, { status: 501 });
}
