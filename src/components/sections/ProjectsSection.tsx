"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { GitBranch, ExternalLink, X, ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "AI", "Web", "Design", "Mobile"];

const PROJECTS = [
  { id: 1, title: "SmartHire AI", description: "AI-powered recruitment platform that screens resumes, ranks candidates, and generates interview questions using GPT-4.", longDescription: "SmartHire AI automates the early stages of recruitment. It parses uploaded resumes, scores candidates against a job description using GPT-4, and generates tailored interview questions. Built with Next.js, Python FastAPI, and MongoDB. Reduced manual screening time by ~70% in testing.", tags: ["Next.js", "Python", "GPT-4", "MongoDB"], category: "AI", gradient: "linear-gradient(135deg,#0071e3,#34aadc)", accent: "#0071e3", github: "https://github.com", demo: "https://demo.example.com", featured: true },
  { id: 2, title: "DevBoard", description: "Full stack project management dashboard for developers — tasks, GitHub integration, and team collaboration.", longDescription: "DevBoard is a Jira-inspired project management tool built for small dev teams. Features include Kanban boards, GitHub PR linking, sprint planning, and real-time updates via WebSockets. Stack: Next.js, Node.js, PostgreSQL, Prisma.", tags: ["Next.js", "Node.js", "PostgreSQL", "WebSockets"], category: "Web", gradient: "linear-gradient(135deg,#34aadc,#30d158)", accent: "#34aadc", github: "https://github.com", demo: "https://demo.example.com", featured: true },
  { id: 3, title: "UIKit Pro", description: "Production-ready React component library with 40+ accessible, customizable components and a Figma design system.", longDescription: "UIKit Pro is a design system and component library built for production use. It includes 40+ fully accessible React components, a matching Figma library, dark/light mode support, and comprehensive Storybook documentation. Built with TypeScript, Radix UI, and Tailwind CSS.", tags: ["React", "TypeScript", "Storybook", "Figma"], category: "Design", gradient: "linear-gradient(135deg,#5e5ce6,#bf5af2)", accent: "#5e5ce6", github: "https://github.com", demo: "https://demo.example.com", featured: false },
  { id: 4, title: "CodeMentor Chat", description: "AI coding assistant that explains errors, suggests fixes, and teaches concepts in real time inside VS Code.", longDescription: "CodeMentor Chat is a VS Code extension powered by the OpenAI API. It reads your current file, understands the error context, and provides plain-English explanations and fix suggestions. It also has a 'teach me' mode that explains the underlying concept.", tags: ["TypeScript", "OpenAI API", "VS Code API"], category: "AI", gradient: "linear-gradient(135deg,#30d158,#34aadc)", accent: "#30d158", github: "https://github.com", demo: null, featured: false },
  { id: 5, title: "ShopFlow", description: "Modern e-commerce storefront with cart, Stripe payments, and a headless CMS for product management.", longDescription: "ShopFlow is a full-featured e-commerce app built with Next.js App Router, Stripe for payments, and Sanity CMS for product management. Features include dynamic product pages, cart with local persistence, order confirmation emails, and an admin dashboard.", tags: ["Next.js", "Stripe", "Sanity CMS", "Tailwind"], category: "Web", gradient: "linear-gradient(135deg,#ff9f0a,#ff6b35)", accent: "#ff9f0a", github: "https://github.com", demo: "https://demo.example.com", featured: true },
  { id: 6, title: "FitTrack Mobile", description: "React Native fitness tracking app with workout logging, progress charts, and AI-generated workout plans.", longDescription: "FitTrack is a cross-platform mobile app built with React Native and Expo. Users log workouts, track personal records, and view progress charts. An AI feature generates personalized weekly workout plans based on goals and history using the OpenAI API.", tags: ["React Native", "Expo", "OpenAI", "SQLite"], category: "Mobile", gradient: "linear-gradient(135deg,#ff375f,#ff6b9d)", accent: "#ff375f", github: "https://github.com", demo: null, featured: false },
];

type Project = typeof PROJECTS[0];

export default function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section ref={ref} id="projects" className="section bg-white-section">
      <div className="container">

        <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65 }} style={{ marginBottom: "3rem" }}>
          <div className="label" style={{ marginBottom: "0.75rem" }}>Projects</div>
          <h2 className="text-headline">Things I&apos;ve built</h2>
        </motion.div>

        {/* Filter pills */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: 0.1 }} style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.5rem" }} role="group" aria-label="Filter projects">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} aria-pressed={filter === cat}
              style={{ padding: "0.375rem 1rem", borderRadius: "980px", fontSize: "0.875rem", fontWeight: 500, border: "1px solid", borderColor: filter === cat ? "rgba(255,255,255,0.80)" : "rgba(255,255,255,0.60)", background: filter === cat ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.48)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", color: filter === cat ? "#0071e3" : "#6e6e73", cursor: "pointer", transition: "all 0.2s", boxShadow: filter === cat ? "0 2px 10px rgba(0,113,227,0.12), inset 0 1px 0 rgba(255,255,255,0.9)" : "inset 0 1px 0 rgba(255,255,255,0.7)" }}>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} inView={inView} onOpen={() => setSelected(project)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, index, inView, onOpen }: { project: Project; index: number; inView: boolean; onOpen: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 7;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -7;
    el.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-3px)`;
    el.style.boxShadow = "0 20px 50px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.95)";
  };
  const handleMouseLeave = () => {
    if (cardRef.current) { cardRef.current.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)"; cardRef.current.style.boxShadow = ""; }
  };

  return (
    <motion.div ref={cardRef} className="glass-card" style={{ padding: "1.5rem", cursor: "pointer", transition: "transform 0.18s ease, box-shadow 0.18s ease" }} initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, delay: index * 0.07 }} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onClick={onOpen} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && onOpen()} aria-label={`View ${project.title}`}>

      {/* Gradient preview block */}
      <div style={{ width: "100%", height: "130px", borderRadius: "14px", background: project.gradient, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem", position: "relative", overflow: "hidden", boxShadow: `0 4px 20px ${project.accent}25` }}>
        {/* Glass overlay on the preview */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.12)", backdropFilter: "blur(2px)" }} />
        <span style={{ fontSize: "2.75rem", fontWeight: 700, color: "rgba(255,255,255,0.55)", letterSpacing: "-0.04em", position: "relative", zIndex: 1 }}>
          {project.title.split(" ").map(w => w[0]).join("")}
        </span>
        {project.featured && (
          <div style={{ position: "absolute", top: "10px", right: "10px", padding: "0.2rem 0.6rem", borderRadius: "980px", background: "rgba(255,255,255,0.25)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.40)", fontSize: "0.6875rem", fontWeight: 600, color: "#fff", zIndex: 1 }}>
            Featured
          </div>
        )}
      </div>

      <div style={{ marginBottom: "0.625rem" }}>
        <span className="tag" style={{ background: `${project.accent}12`, borderColor: `${project.accent}22`, color: project.accent }}>{project.category}</span>
      </div>

      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#1d1d1f", marginBottom: "0.5rem", lineHeight: 1.3 }}>{project.title}</h3>
      <p style={{ fontSize: "0.875rem", color: "#6e6e73", lineHeight: 1.6, marginBottom: "1.125rem" }}>{project.description}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "1.125rem" }}>
        {project.tags.slice(0, 3).map(t => <span key={t} className="tag" style={{ fontSize: "0.6875rem" }}>{t}</span>)}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem", paddingTop: "0.875rem", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", color: "#6e6e73", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#1d1d1f"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#6e6e73"} aria-label={`${project.title} GitHub`}>
            <GitBranch size={13} /> Code
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", color: "#6e6e73", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#1d1d1f"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#6e6e73"} aria-label={`${project.title} demo`}>
            <ExternalLink size={13} /> Live
          </a>
        )}
        <button onClick={onOpen} style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8125rem", color: "#0071e3", background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "inherit" }}>
          Details <ArrowUpRight size={13} />
        </button>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }} onClick={onClose} role="dialog" aria-modal="true">
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.30)", backdropFilter: "blur(12px)" }} />

      <motion.div initial={{ opacity: 0, scale: 0.94, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 14 }} transition={{ duration: 0.28 }} onClick={e => e.stopPropagation()} className="glass-thick" style={{ position: "relative", borderRadius: "24px", padding: "2rem", maxWidth: "540px", width: "100%", maxHeight: "88vh", overflowY: "auto" }}>

        <button onClick={onClose} aria-label="Close" style={{ position: "absolute", top: "1.25rem", right: "1.25rem", width: "30px", height: "30px", borderRadius: "50%", background: "rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.08)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6e6e73" }}>
          <X size={14} />
        </button>

        {/* Gradient preview */}
        <div style={{ width: "100%", height: "150px", borderRadius: "16px", background: project.gradient, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", position: "relative", overflow: "hidden", boxShadow: `0 8px 30px ${project.accent}30` }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.10)" }} />
          <span style={{ fontSize: "3.5rem", fontWeight: 700, color: "rgba(255,255,255,0.50)", letterSpacing: "-0.04em", position: "relative", zIndex: 1 }}>
            {project.title.split(" ").map(w => w[0]).join("")}
          </span>
        </div>

        <span className="tag" style={{ background: `${project.accent}12`, borderColor: `${project.accent}22`, color: project.accent, marginBottom: "0.875rem", display: "inline-flex" }}>{project.category}</span>

        <h2 style={{ fontSize: "1.375rem", fontWeight: 700, color: "#1d1d1f", letterSpacing: "-0.02em", marginBottom: "0.75rem", marginTop: "0.5rem" }}>{project.title}</h2>
        <p style={{ fontSize: "0.9375rem", color: "#6e6e73", lineHeight: 1.68, marginBottom: "1.5rem" }}>{project.longDescription}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "1.5rem" }}>
          {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ flex: 1, justifyContent: "center" }}><GitBranch size={15} /> Source Code</a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}><ExternalLink size={15} /> Live Demo</a>}
        </div>
      </motion.div>
    </motion.div>
  );
}
