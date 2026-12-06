"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, BarChart3, BookOpen, CalendarDays, Check, CheckCircle2,
  ChevronDown, Clock3, Flame, GraduationCap, Headphones, LayoutDashboard,
  Lightbulb, ListTodo, Mic2, Pause, PenLine, Play, Plus, RotateCcw, Search,
  Send, ShieldCheck, Sparkles, Target, Timer, Trophy, Users, Volume2, X, Zap,
  type LucideIcon,
} from "lucide-react";

type View = "Home" | "Practice" | "Vocabulary" | "Writing lab" | "Listen & speak" | "Assignments" | "Schedule" | "Admin";
type Assignment = { id: number; title: string; course: string; due: string; done: boolean; details: string };
type Word = { word: string; meaning: string; example: string };
type NavItem = { label: View; icon: LucideIcon };

const navItems: NavItem[] = [
  { label: "Home", icon: LayoutDashboard }, { label: "Practice", icon: Target },
  { label: "Vocabulary", icon: BookOpen }, { label: "Writing lab", icon: PenLine },
  { label: "Listen & speak", icon: Headphones }, { label: "Assignments", icon: ListTodo },
  { label: "Schedule", icon: CalendarDays },
];
const initialAssignments: Assignment[] = [
  { id: 1, title: "A reflection on language learning", course: "Writing · Unit 4", due: "Tomorrow", done: false, details: "Write 150–200 words about a strategy that helps you learn a language." },
  { id: 2, title: "Vocabulary: education", course: "Vocabulary · Unit 3", due: "Dec 10", done: false, details: "Review this unit's words and use five in original sentences." },
  { id: 3, title: "Listening journal · week 5", course: "Listening · Unit 5", due: "Dec 12", done: true, details: "Listen to a short English clip and write down three key ideas." },
];
const initialWords: Word[] = [
  { word: "Curious", meaning: "Eager to know or learn something.", example: "I was curious about how the new app worked." },
  { word: "Improve", meaning: "To make or become better.", example: "A little practice each day can improve your speaking." },
  { word: "Reliable", meaning: "Able to be trusted or depended on.", example: "A reliable source gives clear evidence for its claims." },
  { word: "Express", meaning: "To communicate a thought, feeling, or idea.", example: "She used a simple example to express her opinion." },
];
const lessons = [
  { day: "MON", date: "08", time: "09:00", end: "10:30", title: "Academic English: Reading", place: "Room B204", kind: "Reading" },
  { day: "TUE", date: "09", time: "11:00", end: "12:30", title: "English Grammar in Use", place: "Room A108", kind: "Grammar" },
  { day: "THU", date: "11", time: "09:00", end: "10:30", title: "Speaking & Communication", place: "Language Lab 2", kind: "Speaking" },
  { day: "FRI", date: "12", time: "13:00", end: "14:30", title: "Academic Writing Workshop", place: "Room B204", kind: "Writing" },
];
const quizQuestions = [
  { prompt: "Choose the most natural phrase:", options: ["I am agree with you.", "I agree with you.", "I agreeing with you."], answer: 1, note: "Agree is a verb, so it doesn't need 'am'." },
  { prompt: "Complete the sentence: She ___ English every day.", options: ["study", "studies", "is study"], answer: 1, note: "With he, she, or it in the present simple, add -s." },
  { prompt: "Which word means 'a result or effect'?", options: ["Outcome", "Routine", "Effort"], answer: 0, note: "An outcome is the result of an action or process." },
];

function readSaved<T,>(key: string, fallback: T): T {
  try { const value = window.localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; }
  catch { return fallback; }
}
function saveLocal(key: string, value: unknown) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be disabled; the current visit still works. */ }
}

function AssignmentRows({ items, onToggle }: { items: Assignment[]; onToggle: (id: number) => void }) {
  if (!items.length) return <p className="empty-state">All caught up. Make room for something new ✨</p>;
  return <div className="assignment-list">{items.map(item => (
    <article className={`assignment-row ${item.done ? "is-done" : ""}`} key={item.id}>
      <button className={`check-button ${item.done ? "checked" : ""}`} aria-label={item.done ? `Mark ${item.title} incomplete` : `Mark ${item.title} complete`} onClick={() => onToggle(item.id)}>{item.done && <Check size={15} />}</button>
      <div className="assignment-copy"><strong>{item.title}</strong><span>{item.course} <i>·</i> {item.due}</span><small>{item.details}</small></div>
      <span className={`status-pill ${item.done ? "complete" : item.due === "Tomorrow" ? "due" : "upcoming"}`}>{item.done ? "Done" : item.due === "Tomorrow" ? "Due soon" : "Upcoming"}</span>
    </article>
  ))}</div>;
}

export default function Home() {
  const [view, setView] = useState<View>("Home");
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [words, setWords] = useState<Word[]>(initialWords);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [filter, setFilter] = useState("All");
  const [writing, setWriting] = useState("");
  const [timerSeconds, setTimerSeconds] = useState(300);
  const [timerRunning, setTimerRunning] = useState(false);
  const [newAssignment, setNewAssignment] = useState("");
  const [newWord, setNewWord] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setAssignments(readSaved("lingua-assignments-v2", initialAssignments));
    setWords(readSaved("lingua-words-v2", initialWords));
    setIsAdmin(readSaved("lingua-admin-v2", false));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) saveLocal("lingua-assignments-v2", assignments); }, [assignments, ready]);
  useEffect(() => { if (ready) saveLocal("lingua-words-v2", words); }, [words, ready]);
  useEffect(() => { if (ready) saveLocal("lingua-admin-v2", isAdmin); }, [isAdmin, ready]);
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => setTimerSeconds(seconds => {
      if (seconds <= 1) { setTimerRunning(false); setNotice("Focus session complete — lovely work!"); return 0; }
      return seconds - 1;
    }), 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);
  useEffect(() => { if (!notice) return; const timeout = window.setTimeout(() => setNotice(""), 3200); return () => window.clearTimeout(timeout); }, [notice]);

  const filteredAssignments = useMemo(() => assignments.filter(item => filter === "All" || (filter === "Done" ? item.done : !item.done)), [assignments, filter]);
  const outstanding = assignments.filter(item => !item.done).length;
  const progress = assignments.length ? Math.round((assignments.filter(item => item.done).length / assignments.length) * 100) : 0;
  const currentQuestion = quizQuestions[quizIndex % quizQuestions.length];
  const currentWord = words[wordIndex % Math.max(words.length, 1)] ?? initialWords[0];
  const writingTips = useMemo(() => {
    const text = writing.trim(); const tips: string[] = [];
    if (!text) return tips;
    if (text.split(/\s+/).length < 35) tips.push("Try adding one more detail or example to develop your idea.");
    if (!/[.!?]$/.test(text)) tips.push("Add punctuation at the end of your final sentence.");
    if (/\bi am agree\b/i.test(text)) tips.push("Grammar: say “I agree,” not “I am agree.”");
    if (/\bhe go\b/i.test(text)) tips.push("Grammar: in the present simple, use “he goes.”");
    if (/(\b\w+\b)(\s+\1\b)/i.test(text)) tips.push("Check for a repeated word.");
    if (!tips.length) tips.push("Nice start! Read it aloud once and check that each sentence supports your main idea.");
    return tips;
  }, [writing]);

  function toggleAssignment(id: number) { setAssignments(items => items.map(item => item.id === id ? { ...item, done: !item.done } : item)); }
  function selectView(next: View) { setView(next); setSearch(""); }
  function speak(text: string) {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.lang = "en-US"; utterance.rate = 0.88; window.speechSynthesis.speak(utterance);
    } else setNotice("Speech playback is not available in this browser.");
  }
  function answerQuiz(index: number) { if (quizChoice !== null) return; setQuizChoice(index); if (index === currentQuestion.answer) setQuizScore(score => score + 1); }
  function nextQuestion() { setQuizIndex(index => index + 1); setQuizChoice(null); }
  function addAssignment() {
    if (!newAssignment.trim()) return;
    setAssignments(items => [{ id: Date.now(), title: newAssignment.trim(), course: "ELT-111 · Added by admin", due: "New", done: false, details: "New classroom task. Add your own notes as you work." }, ...items]);
    setNewAssignment(""); setNotice("Assignment added and saved on this device.");
  }
  function addVocabulary() {
    if (!newWord.trim()) return;
    setWords(items => [...items, { word: newWord.trim(), meaning: "Add a meaning in your own notes as you study.", example: `Try using “${newWord.trim()}” in a sentence of your own.` }]);
    setNewWord(""); setNotice("Word added to your personal practice deck.");
  }
  function resetProgress() {
    setAssignments(initialAssignments); setWords(initialWords); setQuizScore(0); setQuizIndex(0); setQuizChoice(null); setTimerSeconds(300); setNotice("Demo data restored on this device.");
  }
  const pageTitle = view === "Home" ? "A good day to grow." : view;
  const displayedLessons = lessons.filter(item => !search || `${item.title} ${item.kind} ${item.place}`.toLowerCase().includes(search.toLowerCase()));

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#home" onClick={event => { event.preventDefault(); selectView("Home"); }}><span className="brand-mark">e<span>.</span></span><span className="brand-name">lingua<small>YOUR LEARNING SPACE</small></span></a>
      <div className="side-label">YOUR CLASSROOM</div>
      <nav className="side-nav" aria-label="Main navigation">{navItems.map(({ label, icon: Icon }) => <button key={label} className={`nav-item ${view === label ? "active" : ""}`} onClick={() => selectView(label)}><Icon size={18}/><span>{label}</span>{label === "Assignments" && outstanding > 0 && <span className="nav-count">{outstanding}</span>}</button>)}</nav>
      <div className="side-label tools-label">YOUR SPACE</div>
      <button className={`nav-item admin-nav ${view === "Admin" ? "active" : ""}`} onClick={() => selectView("Admin")}><ShieldCheck size={18}/><span>Admin panel</span><span className="admin-tag">{isAdmin ? "ON" : "DEMO"}</span></button>
      <div className="sidebar-note"><div className="note-icon"><Sparkles size={17}/></div><strong>Small steps add up.</strong><p>Keep showing up. Your future self will thank you.</p><div className="streak"><Flame size={14}/> 3-day learning streak</div></div>
      <div className="side-footer"><span className="avatar">E</span><span><strong>ELT-111</strong><small>English language course</small></span><ChevronDown size={16}/></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark">e<span>.</span></span><strong>lingua</strong></div><span className="semester"><i/> FALL SEMESTER <b>/</b> 2026</span><button className="profile-button" onClick={() => setNotice("Your learning progress stays in this browser.")} aria-label="Profile information">E</button></header>
      <div className="welcome-row"><div><div className="eyebrow"><span/> ELT-111 <b>·</b> ENGLISH LANGUAGE</div><h1>{pageTitle}</h1><p className="welcome-subtitle">A little progress each day adds up to big results.</p></div><div className="date-card"><span>THIS WEEK</span><strong>Dec 8–12</strong><CalendarDays size={18}/></div></div>

      {view === "Home" && <>
        <section className="hero-card"><div className="hero-copy"><span className="hero-kicker"><Sparkles size={14}/> YOUR WEEKLY FOCUS</span><h2>Find your voice.<br/><em>Build your English.</em></h2><p>Practice a little, speak a little, and let confidence follow.</p><button className="primary-button" onClick={() => selectView("Practice")}>Start a quick practice <ArrowRight size={16}/></button></div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-sun"/><div className="art-book"><div/><div/><span>✦</span></div><div className="art-caption">YOUR NEXT<br/>CHAPTER</div><span className="art-star star-one">✳</span><span className="art-star star-two">✦</span></div><div className="hero-index">01 <span>/ 04</span></div></section>
        <section className="stats-grid" aria-label="Your learning summary"><article className="stat-card"><span className="stat-icon stat-green"><CalendarDays size={17}/></span><span className="stat-label">Classes this week</span><strong>04</strong><small>Stay in the rhythm</small></article><article className="stat-card"><span className="stat-icon stat-peach"><Target size={17}/></span><span className="stat-label">To do</span><strong>{String(outstanding).padStart(2, "0")}</strong><small>One step at a time</small></article><article className="stat-card"><span className="stat-icon stat-lilac"><GraduationCap size={18}/></span><span className="stat-label">Tasks completed</span><strong>{progress}<span className="percent">%</span></strong><div className="mini-progress"><span style={{ width: `${progress}%` }}/></div></article><article className="stat-card"><span className="stat-icon stat-yellow"><Clock3 size={17}/></span><span className="stat-label">Focus today</span><strong>25<span className="unit">min</span></strong><small>Make a moment count</small></article></section>
        <section className="home-grid"><div className="panel classes-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR LEARNING PLAN</span><h2>Coming up</h2></div><button className="quiet-link" onClick={() => selectView("Schedule")}>See schedule <ArrowRight size={14}/></button></div><LessonList items={lessons.slice(0, 3)}/></div><div className="right-stack"><div className="panel task-panel"><div className="panel-heading"><div><span className="section-kicker">KEEP IT MOVING</span><h2>On your list</h2></div><button className="round-link" onClick={() => selectView("Assignments")} aria-label="See all assignments"><ArrowRight size={16}/></button></div><AssignmentRows items={assignments.filter(item => !item.done).slice(0, 2)} onToggle={toggleAssignment}/></div><div className="quote-card"><span className="quote-mark">“</span><p>Confidence comes from practice, not perfection.</p><span className="quote-by">A NOTE FOR YOUR ENGLISH JOURNEY</span></div></div></section>
        <section className="quick-tools"><div className="quick-intro"><span className="section-kicker">A LITTLE PRACTICE GOES A LONG WAY</span><h2>Pick your next step</h2></div><button className="quick-tool" onClick={() => selectView("Vocabulary")}><span className="quick-icon mint"><BookOpen size={19}/></span><strong>Learn a word</strong><small>Build your vocabulary</small><ArrowRight size={15}/></button><button className="quick-tool" onClick={() => selectView("Writing lab")}><span className="quick-icon peach"><PenLine size={19}/></span><strong>Write a little</strong><small>Get gentle feedback</small><ArrowRight size={15}/></button><button className="quick-tool" onClick={() => selectView("Listen & speak")}><span className="quick-icon lilac"><Volume2 size={19}/></span><strong>Hear it aloud</strong><small>Listen & repeat</small><ArrowRight size={15}/></button></section>
      </>}

      {view === "Practice" && <section className="tool-layout"><article className="panel practice-card"><div className="panel-heading"><div><span className="section-kicker">DAILY MINI-CHALLENGE</span><h2>One question, one win.</h2></div><span className="round-icon"><Zap size={18}/></span></div><div className="quiz-progress"><span>QUESTION {quizIndex % quizQuestions.length + 1} / {quizQuestions.length}</span><span>⭐ {quizScore} correct</span></div><h3 className="question-text">{currentQuestion.prompt}</h3><div className="option-list">{currentQuestion.options.map((option, index) => <button key={option} className={`quiz-option ${quizChoice === index ? (index === currentQuestion.answer ? "correct" : "incorrect") : ""} ${quizChoice !== null && index === currentQuestion.answer ? "correct" : ""}`} onClick={() => answerQuiz(index)} disabled={quizChoice !== null}><span>{String.fromCharCode(65 + index)}</span>{option}{quizChoice !== null && index === currentQuestion.answer && <CheckCircle2 size={17}/>}</button>)}</div>{quizChoice !== null && <div className="answer-note"><Lightbulb size={17}/><span><strong>{quizChoice === currentQuestion.answer ? "That's right!" : "Good try — here's the clue."}</strong> {currentQuestion.note}</span><button onClick={nextQuestion}>Next <ArrowRight size={14}/></button></div>}</article><aside className="panel focus-card"><span className="section-kicker">FOCUS CORNER</span><div className="focus-icon"><Timer size={23}/></div><h2>Five calm minutes.</h2><p>A tiny focus session is a real win. Take one task and give it your attention.</p><div className="timer-display">{String(Math.floor(timerSeconds / 60)).padStart(2, "0")}<span>:</span>{String(timerSeconds % 60).padStart(2, "0")}</div><div className="timer-actions"><button className="primary-button" onClick={() => setTimerRunning(running => !running)}>{timerRunning ? <><Pause size={15}/> Pause</> : <><Play size={15}/> {timerSeconds === 300 ? "Start focus" : "Resume"}</>}</button><button className="icon-button" onClick={() => { setTimerRunning(false); setTimerSeconds(300); }} aria-label="Reset timer"><RotateCcw size={16}/></button></div><small className="local-note">Timer runs only while this page is open.</small></aside></section>}

      {view === "Vocabulary" && <section className="tool-layout vocabulary-layout"><article className="panel vocab-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR PERSONAL DECK</span><h2>Words worth keeping.</h2></div><span className="deck-count">{wordIndex % Math.max(words.length, 1) + 1} / {words.length}</span></div><p className="muted-copy">Tap the card to reveal its meaning. Say the example aloud if you can.</p><button className={`flashcard ${showMeaning ? "revealed" : ""}`} onClick={() => setShowMeaning(value => !value)} aria-label="Flip vocabulary card"><span className="flashcard-label">{showMeaning ? "MEANING + EXAMPLE" : "TAP TO REVEAL"}</span>{!showMeaning ? <><strong>{currentWord.word}</strong><span className="flashcard-hint"><Sparkles size={14}/> Think of a meaning first</span></> : <><strong className="meaning-text">{currentWord.meaning}</strong><em>“{currentWord.example}”</em></>}</button><div className="vocab-actions"><button className="secondary-button" onClick={() => { setShowMeaning(false); setWordIndex(index => (index - 1 + words.length) % words.length); }}><ArrowRight className="flip-arrow" size={15}/> Previous</button><button className="icon-button" onClick={() => speak(currentWord.word)} aria-label="Hear word"><Volume2 size={17}/></button><button className="primary-button" onClick={() => { setShowMeaning(false); setWordIndex(index => (index + 1) % words.length); }}>Next word <ArrowRight size={15}/></button></div></article><aside className="panel word-guide"><span className="section-kicker">A SMART STUDY TIP</span><div className="tip-illustration"><Lightbulb size={29}/></div><h3>Make it yours.</h3><p>Write a sentence connected to your own life. Personal examples make new words easier to remember.</p><button className="quiet-link" onClick={() => setNotice("Tip saved for this study session.")}>Got it <Check size={14}/></button></aside></section>}

      {view === "Writing lab" && <section className="writing-layout"><article className="panel writing-panel"><div className="panel-heading"><div><span className="section-kicker">A FRIENDLY FIRST DRAFT</span><h2>Write without fear.</h2></div><span className="round-icon"><PenLine size={18}/></span></div><p className="muted-copy">Write a few sentences about something you learned this week. Your draft stays on this device.</p><textarea value={writing} onChange={event => setWriting(event.target.value)} placeholder="This week I learned…" rows={8} aria-label="Your writing draft"/><div className="writing-meta"><span>{writing.trim() ? writing.trim().split(/\s+/).length : 0} words</span><span>Private to this browser · autosaved for this visit</span></div><div className="writing-prompt"><Sparkles size={16}/><span><strong>Try this:</strong> What surprised you? Give one example and explain why it mattered.</span></div></article><aside className="panel feedback-panel"><span className="section-kicker">GENTLE WRITING COACH</span><h2>Grow one step at a time.</h2><p className="muted-copy">A few simple checks can help you revise. This is a practice aid, not a full grammar checker.</p>{writingTips.length ? <ul className="feedback-list">{writingTips.map(tip => <li key={tip}><Lightbulb size={16}/><span>{tip}</span></li>)}</ul> : <div className="empty-feedback"><div><PenLine size={21}/></div><strong>Your ideas go here.</strong><span>Start writing to get a helpful next step.</span></div>}<div className="feedback-footer"><CheckCircle2 size={15}/> Your draft is not sent to a server.</div></aside></section>}

      {view === "Listen & speak" && <section className="tool-layout"><article className="panel speaking-panel"><div className="panel-heading"><div><span className="section-kicker">LISTEN · REPEAT · GROW</span><h2>Let the words find their rhythm.</h2></div><span className="round-icon"><Headphones size={18}/></span></div><p className="muted-copy">Listen to a short practice passage, then repeat it at your own pace.</p><div className="audio-card"><div className="audio-art"><Volume2 size={25}/></div><div className="audio-copy"><span>60-SECOND SPEAKING PRACTICE</span><strong>A small step forward</strong><small>Clear pace · American English</small></div><button className="audio-play" onClick={() => speak("Learning a language takes patience. Each time you listen, read, or speak, you take a small step forward. Keep practicing, and your confidence will grow.")} aria-label="Play spoken practice passage"><Play size={17} fill="currentColor"/></button></div><blockquote className="practice-passage">“Learning a language takes patience. Each time you listen, read, or speak, you take a small step forward. Keep practicing, and your confidence will grow.”</blockquote><div className="speak-actions"><button className="primary-button" onClick={() => speak("Learning a language takes patience. Each time you listen, read, or speak, you take a small step forward. Keep practicing, and your confidence will grow.")}><Volume2 size={16}/> Hear it again</button><button className="secondary-button" onClick={() => setNotice("Great effort! Speaking confidence grows with practice.")}><Mic2 size={16}/> I tried saying it</button></div><p className="local-note">Audio uses your browser’s built-in speech voice. No recording is made.</p></article><aside className="panel listening-tip"><span className="section-kicker">SPEAKING TIP</span><div className="tip-illustration peach-tip"><Mic2 size={26}/></div><h3>Slow is smooth.</h3><p>Pause at commas. Stress the important words. You do not need to sound like anyone else to be understood.</p><button className="quiet-link" onClick={() => setNotice("Your confidence reminder is ready whenever you need it.")}>Remember this <ArrowRight size={14}/></button></aside></section>}

      {view === "Assignments" && <section className="panel full-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR COURSEWORK</span><h2>Assignments, at your pace.</h2></div><span className="week-pill"><CheckCircle2 size={14}/> {assignments.filter(item => item.done).length} completed</span></div><div className="filter-row">{["All", "To do", "Done"].map(value => <button key={value} className={`filter-chip ${filter === value ? "selected" : ""}`} onClick={() => setFilter(value)}>{value}{value === "All" ? ` · ${assignments.length}` : value === "Done" ? ` · ${assignments.filter(item => item.done).length}` : ` · ${outstanding}`}</button>)}</div><AssignmentRows items={filteredAssignments} onToggle={toggleAssignment}/><p className="demo-notice">Progress is stored only in this browser on this device. Sample content is for learning practice.</p></section>}

      {view === "Schedule" && <section className="panel full-panel"><div className="panel-heading"><div><span className="section-kicker">DECEMBER 8–12, 2026</span><h2>This week's classes.</h2></div><span className="week-pill"><CalendarDays size={14}/> 4 sessions</span></div><label className="search-box"><Search size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Find a class or room…"/></label><LessonList items={displayedLessons}/>{displayedLessons.length === 0 && <p className="empty-state">No classes match that search. Try another word.</p>}<p className="demo-notice">Sample schedule for the ELT-111 classroom demo.</p></section>}

      {view === "Admin" && <section className="admin-page"><div className="admin-banner"><div className="admin-banner-icon"><ShieldCheck size={21}/></div><div><span className="section-kicker">STUDENT + CLASSROOM TOOLS</span><h2>One learner. A little admin magic.</h2><p>This demo admin panel lets you customize sample content on this device.</p></div><button className={`toggle-switch ${isAdmin ? "on" : ""}`} onClick={() => setIsAdmin(value => !value)} aria-pressed={isAdmin}><span/>{isAdmin ? "Admin on" : "Enable admin"}</button></div>{!isAdmin && <div className="admin-notice"><Lightbulb size={17}/> Turn on admin mode to manage this browser’s demo assignments and vocabulary. This is not a secure instructor login.</div>}<div className="admin-grid"><article className="panel admin-card"><div className="admin-card-icon peach"><Plus size={19}/></div><span className="section-kicker">CLASSROOM CONTENT</span><h3>Add an assignment</h3><p>Create a practice task that appears in your assignment list.</p><div className="admin-form"><input value={newAssignment} onChange={event => setNewAssignment(event.target.value)} placeholder="e.g. Read a short article" disabled={!isAdmin} onKeyDown={event => { if (event.key === "Enter") addAssignment(); }}/><button className="primary-button" onClick={addAssignment} disabled={!isAdmin || !newAssignment.trim()}><Plus size={15}/> Add task</button></div><small>{assignments.length} tasks in this browser</small></article><article className="panel admin-card"><div className="admin-card-icon mint"><BookOpen size={19}/></div><span className="section-kicker">STUDENT RESOURCES</span><h3>Grow the word deck</h3><p>Add a vocabulary word to your personal practice cards.</p><div className="admin-form"><input value={newWord} onChange={event => setNewWord(event.target.value)} placeholder="Add a new word" disabled={!isAdmin} onKeyDown={event => { if (event.key === "Enter") addVocabulary(); }}/><button className="primary-button" onClick={addVocabulary} disabled={!isAdmin || !newWord.trim()}><Plus size={15}/> Add word</button></div><small>{words.length} words ready to practice</small></article><article className="panel admin-card admin-overview"><div className="admin-card-icon lilac"><BarChart3 size={19}/></div><span className="section-kicker">YOUR LOCAL SNAPSHOT</span><h3>Learning at a glance</h3><div className="snapshot-row"><span><ListTodo size={15}/> Tasks completed</span><strong>{assignments.filter(item => item.done).length} / {assignments.length}</strong></div><div className="snapshot-row"><span><BookOpen size={15}/> Vocabulary cards</span><strong>{words.length}</strong></div><div className="snapshot-row"><span><Users size={15}/> Learner profile</span><strong>Student</strong></div><div className="progress-track"><span style={{ width: `${progress}%` }}/></div><small>{progress}% task completion · stored on this device</small></article><article className="panel admin-card admin-reset"><div className="admin-card-icon yellow"><RotateCcw size={18}/></div><span className="section-kicker">START FRESH</span><h3>Restore the sample</h3><p>Reset assignments, vocabulary, and practice score to the original demo content.</p><button className="secondary-button" onClick={resetProgress}><RotateCcw size={15}/> Reset demo data</button></article></div><p className="admin-disclaimer"><ShieldCheck size={15}/> Demo only: admin mode is a local interface toggle, not authentication. Nothing here is shared or synced across users.</p></section>}

      <footer className="page-footer"><span>LINGUA <i>·</i> MADE FOR LEARNING</span><span>ELT-111 <i>·</i> CLASSROOM DEMO</span></footer>
    </main>
    <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.slice(0, 5).map(({ label, icon: Icon }) => <button key={label} className={view === label ? "active" : ""} onClick={() => selectView(label)}><Icon size={19}/><span>{label === "Listen & speak" ? "Listen" : label}</span></button>)}<button className={view === "Admin" ? "active" : ""} onClick={() => selectView("Admin")}><ShieldCheck size={19}/><span>Admin</span></button></nav>
    {notice && <div className="toast" role="status"><CheckCircle2 size={17}/>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
    {!ready && <span className="sr-only" aria-live="polite">Loading saved preferences</span>}
  </div>;
}

function LessonList({ items }: { items: typeof lessons }) {
  return <div className="lesson-list">{items.map(lesson => <article className="lesson-row" key={`${lesson.day}-${lesson.title}`}><div className="lesson-date"><strong>{lesson.day}</strong><span>{lesson.date}</span></div><div className="lesson-copy"><strong>{lesson.title}</strong><span><Clock3 size={12}/>{lesson.time}–{lesson.end}<i>·</i>{lesson.place}</span></div><span className={`lesson-kind ${lesson.kind.toLowerCase()}`}>{lesson.kind}</span></article>)}</div>;
}
