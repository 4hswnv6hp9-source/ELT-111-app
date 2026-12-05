"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight, BookOpen, CalendarDays, Check, ChevronRight, Clock3,
  FileText, GraduationCap, LayoutDashboard, MapPin, Sparkles, Target, Users,
} from "lucide-react";

type Page = "Home" | "Schedule" | "Assignments" | "Resources";
type Status = "Due soon" | "Upcoming" | "Submitted";
type Assignment = { title: string; course: string; due: string; status: Status };

const initialAssignments: Assignment[] = [
  { title: "A short reflection on language learning", course: "Writing · Unit 4", due: "Due tomorrow", status: "Due soon" },
  { title: "Vocabulary practice: education", course: "Vocabulary · Unit 3", due: "Dec 10", status: "Upcoming" },
  { title: "Listening journal — week 5", course: "Listening · Unit 5", due: "Submitted Nov 30", status: "Submitted" },
];

const lessons = [
  { day: "MON", date: "08", time: "09:00", end: "10:30", title: "Academic English: Reading", place: "Room B204", kind: "Reading" },
  { day: "TUE", date: "09", time: "11:00", end: "12:30", title: "English Grammar in Use", place: "Room A108", kind: "Grammar" },
  { day: "THU", date: "11", time: "09:00", end: "10:30", title: "Speaking & Communication", place: "Language Lab 2", kind: "Speaking" },
  { day: "FRI", date: "12", time: "13:00", end: "14:30", title: "Academic Writing Workshop", place: "Room B204", kind: "Writing" },
];

const navItems: { label: Page; icon: typeof LayoutDashboard }[] = [
  { label: "Home", icon: LayoutDashboard },
  { label: "Schedule", icon: CalendarDays },
  { label: "Assignments", icon: FileText },
  { label: "Resources", icon: BookOpen },
];

function AssignmentList({ items, onSubmit }: { items: Assignment[]; onSubmit?: (title: string) => void }) {
  if (!items.length) return <p className="empty-state">Nothing here right now. You’re all caught up ✨</p>;
  return <div className="assignment-list">{items.map((item) => (
    <div className="assignment-row" key={item.title}>
      <div className="assignment-symbol"><FileText size={17} /></div>
      <div className="assignment-copy"><div className="assignment-title">{item.title}</div><div className="assignment-meta">{item.course} <span>·</span> {item.due}</div></div>
      {onSubmit && item.status !== "Submitted" ? <button className="submit-button" onClick={() => onSubmit(item.title)}>Mark done</button> : <span className={`status ${item.status === "Submitted" ? "submitted" : item.status === "Due soon" ? "due" : "upcoming"}`}>{item.status === "Submitted" && <Check size={12} />}{item.status}</span>}
    </div>
  ))}</div>;
}

function LessonList({ compact = false }: { compact?: boolean }) {
  const visible = compact ? lessons.slice(0, 3) : lessons;
  return <div className="lesson-list">{visible.map((lesson) => (
    <article className="lesson-row" key={lesson.title}>
      <div className="lesson-date"><strong>{lesson.day}</strong><span>{lesson.date}</span></div>
      <div className="lesson-copy"><div className="lesson-title">{lesson.title}</div><div className="lesson-meta"><Clock3 size={13} /> {lesson.time}–{lesson.end}<span className="dot">·</span><MapPin size={13} /> {lesson.place}</div></div>
      <span className="lesson-kind">{lesson.kind}</span>
    </article>
  ))}</div>;
}

export default function Home() {
  const [page, setPage] = useState<Page>("Home");
  const [assignments, setAssignments] = useState(initialAssignments);
  const [filter, setFilter] = useState<"All" | Status>("All");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("elt111-assignments");
      if (saved) setAssignments(JSON.parse(saved) as Assignment[]);
    } catch { /* Start with the sample assignments if browser storage is unavailable. */ }
    setReady(true);
  }, []);

  const markDone = (title: string) => {
    setAssignments((current) => {
      const updated = current.map((item) => item.title === title ? { ...item, status: "Submitted" as const, due: "Marked done on this device" } : item);
      try { window.localStorage.setItem("elt111-assignments", JSON.stringify(updated)); } catch { /* The interaction still works for this visit. */ }
      return updated;
    });
  };
  const filtered = useMemo(() => filter === "All" ? assignments : assignments.filter((item) => item.status === filter), [assignments, filter]);
  const title = page === "Home" ? "A good day to grow." : page;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); setPage("Home"); }}>
          <span className="brand-mark"><span>e</span></span><span><strong>lingua</strong><small>YOUR LEARNING SPACE</small></span>
        </a>
        <div className="side-label">MENU</div>
        <nav className="side-nav" aria-label="Main navigation">{navItems.map(({ label, icon: Icon }) => <button key={label} className={page === label ? "nav-item active" : "nav-item"} onClick={() => setPage(label)}><Icon size={18} /><span>{label}</span>{label === "Assignments" && <span className="nav-count">2</span>}</button>)}</nav>
        <div className="sidebar-note"><div className="note-icon"><Sparkles size={17} /></div><strong>Small steps add up.</strong><p>Keep showing up. Your future self will thank you.</p><div className="note-streak"><span>✦</span> Your learning journey</div></div>
        <div className="side-footer"><span className="avatar">E</span><span><strong>ELT-111</strong><small>English language course</small></span><ChevronRight size={16} /></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="mobile-brand"><span className="brand-mark"><span>e</span></span><strong>lingua</strong></div><div className="semester"><span className="live-dot" /> FALL SEMESTER <span className="semester-divider">/</span> 2026</div><button className="avatar top-avatar" aria-label="Course profile">E</button></header>
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" /> ELT-111 · ENGLISH LANGUAGE</div><h1>{title}</h1><p className="welcome-subtitle">A little progress each day adds up to big results.</p></div><div className="date-card"><span>THIS WEEK</span><strong>Dec 8–12</strong><CalendarDays size={18} /></div></section>

        {page === "Home" && <>
          <section className="hero-card"><div className="hero-copy"><span className="hero-kicker"><Sparkles size={14} /> YOUR WEEKLY FOCUS</span><h2>Find your voice.<br /><em>Build your English.</em></h2><p>Practice a little, speak a little, and let confidence follow.</p><button className="hero-button" onClick={() => setPage("Resources")}>Explore learning resources <ArrowUpRight size={16} /></button></div><div className="hero-art" aria-hidden="true"><div className="art-sun" /><div className="art-book"><div className="book-page left-page" /><div className="book-page right-page" /><div className="book-leaf leaf-one">a</div><div className="book-leaf leaf-two">A</div><div className="book-spark">✦</div></div><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /></div><div className="hero-index">01 <span>/ 04</span></div></section>
          <section className="stats-grid" aria-label="Course overview"><div className="stat-card"><span className="stat-icon stat-green"><CalendarDays size={17} /></span><span className="stat-label">Classes this week</span><strong>04</strong><small>Stay in the rhythm</small></div><div className="stat-card"><span className="stat-icon stat-peach"><Target size={17} /></span><span className="stat-label">To do</span><strong>{assignments.filter((item) => item.status !== "Submitted").length.toString().padStart(2, "0")}</strong><small>One step at a time</small></div><div className="stat-card"><span className="stat-icon stat-lilac"><GraduationCap size={18} /></span><span className="stat-label">Course progress</span><strong>68<span className="percent">%</span></strong><div className="mini-progress"><span /></div></div><div className="stat-card"><span className="stat-icon stat-yellow"><Clock3 size={17} /></span><span className="stat-label">Study goal</span><strong>6.5<span className="unit">h</span></strong><small>Keep your momentum</small></div></section>
          <section className="home-grid"><div className="panel classes-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR LEARNING PLAN</span><h2>Coming up</h2></div><button className="quiet-link" onClick={() => setPage("Schedule")}>See schedule <ChevronRight size={15} /></button></div><LessonList compact /></div><div className="right-stack"><div className="panel task-panel"><div className="panel-heading"><div><span className="section-kicker">KEEP IT MOVING</span><h2>On your list</h2></div><button className="round-link" aria-label="See all assignments" onClick={() => setPage("Assignments")}><ArrowUpRight size={16} /></button></div><AssignmentList items={assignments.filter((item) => item.status !== "Submitted").slice(0, 2)} onSubmit={markDone} /></div><div className="quote-card"><span className="quote-mark">“</span><p>Confidence comes from practice, not perfection.</p><span className="quote-by">A NOTE FOR YOUR ENGLISH JOURNEY</span></div></div></section>
        </>}

        {page === "Schedule" && <section className="panel full-panel"><div className="panel-heading"><div><span className="section-kicker">DECEMBER 8–12, 2026</span><h2>This week’s classes</h2></div><span className="week-pill"><CalendarDays size={14} /> 4 sessions</span></div><LessonList /><p className="demo-notice">Sample schedule for the ELT-111 classroom demo.</p></section>}

        {page === "Assignments" && <section className="panel full-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR COURSEWORK</span><h2>Assignments</h2></div><span className="week-pill"><Check size={14} /> {assignments.filter((item) => item.status === "Submitted").length} completed</span></div><div className="filter-row">{(["All", "Due soon", "Upcoming", "Submitted"] as const).map((value) => <button key={value} className={filter === value ? "filter-chip selected" : "filter-chip"} onClick={() => setFilter(value)}>{value}</button>)}</div><AssignmentList items={filtered} onSubmit={markDone} /><p className="demo-notice">“Mark done” is saved only in this browser on this device. Sample assignments are illustrative.</p></section>}

        {page === "Resources" && <section className="resources-grid"><div className="resource-intro"><span className="section-kicker">YOUR TOOLKIT</span><h2>Curiosity is<br />a great place to start.</h2><p>Try one small activity today. There’s no perfect way to learn a language—just your way.</p></div><article className="resource-card resource-mint"><span className="resource-number">01 / READ</span><div className="resource-illustration"><BookOpen size={31} /></div><h3>Read something interesting</h3><p>Choose a short article in English. Highlight three new words and use each in a sentence.</p><span className="resource-time"><Clock3 size={13} /> 10 MIN</span></article><article className="resource-card resource-peach"><span className="resource-number">02 / SPEAK</span><div className="resource-illustration"><Users size={31} /></div><h3>Say it out loud</h3><p>Talk about your day for one minute. Keep going—even if you need to rephrase.</p><span className="resource-time"><Clock3 size={13} /> 5 MIN</span></article><article className="resource-card resource-lilac"><span className="resource-number">03 / WRITE</span><div className="resource-illustration"><FileText size={31} /></div><h3>Keep a tiny journal</h3><p>Write three lines about something you learned, noticed, or enjoyed today.</p><span className="resource-time"><Clock3 size={13} /> 8 MIN</span></article></section>}
        <footer className="page-footer"><span>LINGUA <span className="footer-dot">✳</span> MADE FOR LEARNING</span><span>ELT-111 · CLASSROOM DEMO</span></footer>
      </main>
      <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(({ label, icon: Icon }) => <button key={label} className={page === label ? "active" : ""} onClick={() => setPage(label)}><Icon size={19} /><span>{label}</span></button>)}</nav>
      {!ready && <span className="sr-only" aria-live="polite">Loading saved preferences</span>}
    </div>
  );
}
