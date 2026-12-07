import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, Headphones, Lightbulb, ShieldCheck } from "lucide-react";
import { librarySections } from "@/lib/learning-library";

export const metadata = { title: "Knowledge library · Lingua ELT-111", description: "Free English learning guides, reading ideas, public-domain books, and study strategies." };

export default function KnowledgePage() {
  return <main className="knowledge-page">
    <header className="home-header"><Link className="brand" href="/"><span className="brand-mark">e<span>.</span></span><span className="brand-name">lingua<small>YOUR LEARNING SPACE</small></span></Link><Link className="admin-entry" href="/admin"><ShieldCheck size={15}/> Admin sign in</Link></header>
    <div className="knowledge-back"><Link href="/"><ArrowLeft size={15}/> Back to your learning space</Link></div>
    <section className="knowledge-hero"><span className="section-kicker">A LIBRARY FOR CURIOUS MINDS</span><h1>Useful English,<br/><em>out in the world.</em></h1><p>Short, practical lessons and hand-picked places to keep learning. Read at your pace; save one idea and try it today.</p><div className="knowledge-meta"><span><BookOpen size={14}/> Free learning materials</span><span><Headphones size={14}/> Read, listen, and practice</span></div></section>
    <section className="knowledge-disclaimer"><Lightbulb size={18}/><span>These original study notes are for practice, not professional or academic advice. External websites have their own content and terms. Check an author's words and cite sources in your coursework.</span></section>
    {librarySections.map(section => <section className="library-section" key={section.title}><div className="library-heading"><span className="section-kicker">{section.kicker}</span><h2>{section.title}</h2><p>{section.intro}</p></div><div className="library-grid">{section.items.map(item => <article className="library-card" key={item.title}><div className="library-card-top"><span className={`library-mark ${item.color}`}>{item.kind}</span><span className="reading-time">{item.time}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="try-this"><strong>Try this</strong><span>{item.activity}</span></div>{item.href && <a className="resource-link" href={item.href} target="_blank" rel="noreferrer">{item.linkLabel ?? "Open the source"}<ExternalLink size={14}/></a>}</article>)}</div></section>)}
    <section className="source-note"><ShieldCheck size={18}/><p><strong>Learn with care.</strong> The library explains concepts in original, student-friendly language. Linked books and references belong to their respective authors and publishers; verify publication details before citing them.</p></section>
    <footer className="page-footer"><span>LINGUA · KEEP YOUR CURIOSITY</span><Link href="/">Back to home</Link></footer>
  </main>;
}
