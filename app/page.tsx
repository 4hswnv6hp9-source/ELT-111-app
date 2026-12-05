"use client";

import { useMemo, useState } from "react";
import {
  Bell, BookOpen, CalendarDays, Check, ClipboardList, Clock3, GraduationCap,
  LayoutDashboard, MapPin, Megaphone, NotebookPen, Users, Video,
} from "lucide-react";

type Page = "Dashboard" | "Schedule" | "Assignments";
type AssignmentStatus = "Due soon" | "Upcoming" | "Submitted";
type Assignment = { title: string; course: string; due: string; status: AssignmentStatus };

const initialAssignments: Assignment[] = [
  { title: "A short reflection on language learning", course: "Writing · Unit 4", due: "Due tomorrow", status: "Due soon" },
  { title: "Vocabulary practice: education", course: "Vocabulary · Unit 3", due: "Due Dec 10", status: "Upcoming" },
  { title: "Listening journal — week 5", course: "Listening · Unit 5", due: "Submitted Nov 30", status: "Submitted" },
];

const lessons = [
  { day: "MON", date: "08", time: "09:00", period: "10:30", title: "Academic English: Reading", place: "Room B204", mode: "In person" },
  { day: "TUE", date: "09", time: "11:00", period: "12:30", title: "English Grammar in Use", place: "Room A108", mode: "In person" },
  { day: "THU", date: "11", time: "09:00", period: "10:30", title: "Speaking & Communication", place: "Language Lab 2", mode: "In person" },
  { day: "FRI", date: "12", time: "13:00", period: "14:30", title: "Academic Writing Workshop", place: "Room B204", mode: "In person" },
];

const navItems: { label: Page; icon: typeof LayoutDashboard }[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Schedule", icon: CalendarDays },
  { label: "Assignments", icon: ClipboardList },
];

function Status({ status }: { status: AssignmentStatus }) {
  const className = status === "Due soon" ? "due" : status === "Submitted" ? "submitted" : "upcoming";
  return <span className={`status ${className}`}>{status === "Submitted" && <Check size={12} />}{status}</span>;
}

function AssignmentRows({ assignments, onSubmit }: { assignments: Assignment[]; onSubmit?: (title: string) => void }) {
  if (!assignments.length) return <div className="empty-state">No assignments in this view.</div>;
  return <div className="assignment-list">{assignments.map((item) => (
    <div className="assignment-row" key={item.title}>
      <div><div className="assignment-title">{item.title}</div><div className="assignment-meta">{item.course} · {item.due}</div></div>
      {onSubmit && item.status !== "Submitted" ? <button className="assignment-action" onClick={() => onSubmit(item.title)}>Mark submitted</button> : <Status status={item.status} />}
    </div>
  ))}</div>;
}

function LessonRows({ compact = false }: { compact?: boolean }) {
  return <div className="lesson-list">{lessons.slice(0, compact ? 3 : lessons.length).map((lesson) => (
    <div className="lesson-row" key={lesson.title}>
      <div className="lesson-time">{lesson.day} {lesson.date}<br />{lesson.time}–{lesson.period}</div>
      <div><div className="lesson-title">{lesson.title}</div><div className="lesson-meta"><MapPin size={12} style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }} />{lesson.place}</div></div>
      <span className="lesson-tag">{lesson.mode}</span>
    </div>
  ))}</div>;
}

export default function Home() {
  const [page, setPage] = useState<Page>("Dashboard");
  const [assignments, setAssignments] = useState(initialAssignments);
  const [filter, setFilter] = useState<"All" | AssignmentStatus>("All");
  const filteredAssignments = useMemo(() => filter === "All" ? assignments : assignments.filter((item) => item.status === filter), [assignments, filter]);
  const markSubmitted = (title: string) => setAssignments((current) => current.map((item) => item.title === title ? { ...item, status: "Submitted", due: "Submitted just now" } : item));

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">E</div><div><div className="brand-name">ELT Classroom</div><div className="brand-caption">Millat Umidi University</div></div></div>
        <div className="nav-label">Learning space</div>
        <nav className="nav-list" aria-label="Main navigation">{navItems.map(({ label, icon: Icon }) => <button key={label} className={`nav-button ${page === label ? "active" : ""}`} onClick={() => setPage(label)} aria-current={page === label ? "page" : undefined}><Icon size={17} />{label}</button>)}</nav>
        <div className="nav-label" style={{ marginTop: 30 }}>Course</div>
        <div className="nav-list"><button className="nav-button" onClick={() => setPage("Dashboard")}><BookOpen size={17} />Course overview</button><button className="nav-button" onClick={() => setPage("Dashboard")}><Megaphone size={17} />Announcements</button></div>
        <div className="sidebar-bottom"><div className="course-chip"><small>Current course</small><strong>ELT-111 · English</strong></div><div className="profile"><div className="avatar">ST</div><div><div className="profile-name">Student account</div><div className="profile-role">ELT-111 learner</div></div></div></div>
      </aside>

      <main className="main">
        <header className="topbar"><div className="breadcrumb">My courses&nbsp; / &nbsp;<b>ELT-111</b></div><div className="top-actions"><span className="term">Fall semester · 2026</span><button className="icon-button" aria-label="Notifications"><Bell size={17} /></button></div></header>
        <div className="page-heading"><div><div className="eyebrow">ELT-111 · English language course</div><h1>{page === "Dashboard" ? "Welcome back, student" : page}</h1><p className="heading-note">{page === "Dashboard" ? "Here’s what’s happening in your classroom." : page === "Schedule" ? "Your upcoming classes and study sessions." : "Keep track of work and upcoming deadlines."}</p></div><div className="date-pill">Thursday, December 4, 2026</div></div>

        {page === "Dashboard" && <>
          <section className="stats" aria-label="Course overview">
            <div className="stat-card"><div className="stat-top">Upcoming classes<span className="stat-icon"><CalendarDays size={16} /></span></div><div className="stat-value">04</div><div className="stat-foot">scheduled this week</div></div>
            <div className="stat-card"><div className="stat-top">Assignments due<span className="stat-icon"><NotebookPen size={16} /></span></div><div className="stat-value">02</div><div className="stat-foot">next deadline: tomorrow</div></div>
            <div className="stat-card"><div className="stat-top">Course progress<span className="stat-icon"><GraduationCap size={17} /></span></div><div className="stat-value">68%</div><div className="stat-foot">steady progress this term</div></div>
            <div className="stat-card"><div className="stat-top">Study time<span className="stat-icon"><Clock3 size={16} /></span></div><div className="stat-value">6.5h</div><div className="stat-foot">logged this week</div></div>
          </section>
          <div className="content-grid"><div className="stack">
            <section className="card"><div className="card-heading"><h2>Upcoming classes</h2><button className="text-link" onClick={() => setPage("Schedule")}>Full schedule&nbsp; →</button></div><LessonRows compact /></section>
            <section className="card"><div className="card-heading"><h2>Assignments</h2><button className="text-link" onClick={() => setPage("Assignments")}>View all&nbsp; →</button></div><AssignmentRows assignments={assignments.slice(0, 2)} /></section>
          </div><div className="stack">
            <section className="card"><div className="card-heading"><h2>Course progress</h2><GraduationCap size={18} color="#2f7256" /></div><div className="progress-label"><span>Overall completion</span><strong>68%</strong></div><div className="progress-track"><div className="progress-fill" /></div><div className="progress-label"><span>17 of 25 learning activities</span><span>This term</span></div></section>
            <section className="card"><div className="card-heading"><h2>Class announcement</h2><Megaphone size={17} color="#2f7256" /></div><div className="notice"><div className="notice-icon"><Bell size={16} /></div><div><div className="notice-title">Welcome to ELT-111!</div><div className="notice-copy">Check the weekly schedule and bring your course notebook to the next class. Your instructor will share reading materials in class.</div></div></div></section>
            <section className="card"><div className="card-heading"><h2>Study group</h2><Users size={17} color="#2f7256" /></div><div className="notice-copy" style={{ marginTop: 0 }}>Practice speaking with classmates after Thursday’s lesson. Ask your instructor for the meeting details.</div></section>
          </div></div>
        </>}

        {page === "Schedule" && <section className="card"><div className="card-heading"><h2>This week’s classes</h2><span className="lesson-tag">December 8–12</span></div><LessonRows /></section>}

        {page === "Assignments" && <section className="card"><div className="card-heading"><h2>Course assignments</h2><span className="lesson-tag">{assignments.filter((item) => item.status !== "Submitted").length} to complete</span></div><div className="filter-row" role="group" aria-label="Filter assignments">{(["All", "Due soon", "Upcoming", "Submitted"] as const).map((item) => <button key={item} className={`filter-button ${filter === item ? "selected" : ""}`} onClick={() => setFilter(item)}>{item}</button>)}</div><AssignmentRows assignments={filteredAssignments} onSubmit={markSubmitted} /></section>}
      </main>
      <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(({ label, icon: Icon }) => <button key={label} className={page === label ? "active" : ""} onClick={() => setPage(label)}><Icon size={19} /><span>{label}</span></button>)}</nav>
    </div>
  );
}
