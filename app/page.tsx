"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Check, Clock3, Headphones, Lightbulb, LockKeyhole, PenLine, Sparkles, Target } from "lucide-react";

type Task = { id: string; title: string; done: boolean };
const starterTasks: Task[] = [
  { id: "read", title: "Read one short English article", done: false },
  { id: "words", title: "Learn three useful words", done: false },
  { id: "write", title: "Write a five-sentence reflection", done: false },
];
const activities = [
  { title: "Practice", detail: "Quick grammar and vocabulary challenges", href: "/practice", icon: Target, color: "mint" },
  { title: "Knowledge library", detail: "Guides, reading, and trustworthy sources", href: "/knowledge", icon: BookOpen, color: "peach" },
  { title: "Writing lab", detail: "Draft, revise, and learn from common mistakes", href: "/writing", icon: PenLine, color: "lilac" },
  { title: "Listen & speak", detail: "Use your browser voice to practice aloud", href: "/speaking", icon: Headphones, color: "yellow" },
];

export default function Home() {
  const [tasks, setTasks] = useState(starterTasks);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lingua-study-tasks-v1");
      if (saved) setTasks(JSON.parse(saved) as Task[]);
    } catch { /* Continue with sample tasks if local storage is unavailable. */ }
    setReady(true);
  }, []);
  function toggleTask(id: string) {
    setTasks(current => {
      const next = current.map(task => task.id === id ? { ...task, done: !task.done } : task);
      try { localStorage.setItem("lingua-study-tasks-v1", JSON.stringify(next)); } catch { /* Current visit still works. */ }
      return next;
    });
  }
  const complete = tasks.filter(task => task.done).length;
  return <main className="student-home">
    <header className="home-header"><Link className="brand" href="/"><span className="brand-mark">e<span>.</span></span><span className="brand-name">lingua<small>YOUR LEARNING SPACE</small></span></Link><Link className="admin-entry" href="/admin"><LockKeyhole size={15}/> Admin sign in</Link></header>
    <section className="welcome-row"><div><div className="eyebrow"><span/> ELT-111 · ENGLISH LANGUAGE</div><h1>Small steps.<br/><em>Real progress.</em></h1><p className="welcome-subtitle">A friendly space to build English skills, one curious question at a time.</p><Link className="primary-button home-cta" href="/knowledge">Explore the knowledge library <ArrowRight size={16}/></Link></div><div className="home-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-sun"/><div className="art-book"><BookOpen size={54}/></div><Sparkles className="art-sparkle" size={27}/><span>LEARN A LITTLE<br/>EVERY DAY</span></div></section>
    <section className="home-progress panel"><div className="panel-heading"><div><span className="section-kicker">YOUR GENTLE DAILY PLAN</span><h2>Three small wins</h2></div><span className="week-pill"><Check size={14}/> {complete} of {tasks.length} done</span></div><div className="home-task-list">{tasks.map(task => <label key={task.id} className={`home-task ${task.done ? "is-done" : ""}`}><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)}/><span className="custom-check">{task.done && <Check size={14}/>}</span><span>{task.title}</span></label>)}</div><div className="progress-track"><span style={{ width: `${tasks.length ? complete / tasks.length * 100 : 0}%` }}/></div><small className="local-note">{ready ? "Your checklist saves in this browser on this device." : "Loading saved checklist…"}</small></section>
    <section className="activity-section"><div className="panel-heading"><div><span className="section-kicker">A TOOL FOR EVERY KIND OF LEARNER</span><h2>Choose what feels useful today.</h2></div></div><div className="activity-grid">{activities.map(({ title, detail, href, icon: Icon, color }) => <Link className="activity-card" key={title} href={href}><span className={`quick-icon ${color}`}><Icon size={20}/></span><strong>{title}</strong><small>{detail}</small><ArrowRight className="activity-arrow" size={16}/></Link>)}</div></section>
    <section className="home-note"><Lightbulb size={19}/><p><strong>Learning note:</strong> Mistakes are useful clues. Notice one, understand the pattern, then try again in a new sentence.</p></section>
    <footer className="page-footer"><span>LINGUA · MADE FOR LEARNING</span><span>Student progress stays on this device.</span></footer>
  </main>;
}
