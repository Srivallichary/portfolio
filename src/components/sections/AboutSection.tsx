"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2, Brain, Palette, Layers, Cpu, Globe, GitBranch, Smartphone,
  GraduationCap, School,
} from "lucide-react";

const STRENGTHS = [
  { icon: Code2,      label: "Full Stack Dev",       desc: "React, Next.js, Node.js — end-to-end.",           color: "icon-blue",   accent: "#0071e3" },
  { icon: Brain,      label: "AI Integration",       desc: "GPT-4, LangChain, Python ML pipelines.",          color: "icon-purple", accent: "#5e5ce6" },
  { icon: Palette,    label: "UI/UX Design",         desc: "Figma to pixel-perfect implementation.",          color: "icon-pink",   accent: "#ff375f" },
  { icon: Layers,     label: "Design Systems",       desc: "Scalable component libraries that ship.",         color: "icon-orange", accent: "#ff9f0a" },
  { icon: Cpu,        label: "API Development",      desc: "REST APIs, auth, and backend architecture.",      color: "icon-teal",   accent: "#34aadc" },
  { icon: Globe,      label: "Web Performance",      desc: "Core Web Vitals, SSR/SSG, fast deploys.",         color: "icon-green",  accent: "#30d158" },
  { icon: GitBranch,  label: "CI/CD & DevOps",       desc: "GitHub Actions, Vercel, Railway.",                color: "icon-blue",   accent: "#0071e3" },
  { icon: Smartphone, label: "Responsive Design",    desc: "Mobile-first, every screen size.",                color: "icon-purple", accent: "#5e5ce6" },
];

/* ── Correct timeline: started coding 2024, now 2026 ── */
const TIMELINE = [
  {
    year: "2024",
    title: "Started Coding",
    desc: "Picked up HTML, CSS, and JavaScript — immediately hooked on building for the web.",
  },
  {
    year: "2024",
    title: "React & Next.js",
    desc: "Learned component-driven development, built first interactive apps with React.",
  },
  {
    year: "2025",
    title: "Full Stack & AI",
    desc: "Expanded into Node.js, MongoDB, Python, and AI integration with OpenAI & LangChain.",
  },
  {
    year: "2025",
    title: "Valkey & Caching",
    desc: "Explored Valkey (Redis-compatible in-memory store) for caching and session management.",
  },
  {
    year: "2026",
    title: "Final Year & Open to Work",
    desc: "BSc MAICs final year — actively looking for software engineering roles and internships.",
    active: true,
  },
];

/* ── Education ── */
const EDUCATION = [
  {
    icon: School,
    level: "Schooling",
    institution: "GMR Chinmaya Vidyalaya",
    year: "Completed 2022",
    gradient: "linear-gradient(135deg,#34aadc,#0071e3)",
  },
  {
    icon: School,
    level: "Intermediate",
    institution: "Infant Jesus Junior College",
    year: "Completed 2024",
    gradient: "linear-gradient(135deg,#5e5ce6,#bf5af2)",
  },
  {
    icon: GraduationCap,
    level: "BSc MAICs",
    institution: "Mathematics, AI & Computer Science",
    year: "3rd Year · Final Year · 2024–Present",
    gradient: "linear-gradient(135deg,#0071e3,#5e5ce6)",
    current: true,
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="about" className="section bg-white-section">
      <div className="container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ marginBottom: "3.5rem" }}
        >
          <div className="label" style={{ marginBottom: "0.75rem" }}>About Me</div>
          <h2 className="text-headline" style={{ maxWidth: "480px" }}>
            Developer, designer,<br />and problem solver
          </h2>
        </motion.div>

        {/* ── Row 1: Bio + Timeline ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem", marginBottom: "1.25rem" }}>

          {/* Bio card — iridescent glass */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="glass-iridescent"
            style={{ padding: "2rem" }}
          >
            {/* Avatar */}
            <div style={{ width: "64px", height: "64px", borderRadius: "18px", background: "linear-gradient(135deg, #0071e3, #5e5ce6)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem", boxShadow: "0 4px 16px rgba(0,113,227,0.30)", flexShrink: 0 }}>
              <span style={{ fontSize: "1.5rem", fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>S</span>
            </div>

            <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1d1d1f", marginBottom: "0.2rem" }}>
              Srivalli Kammari
            </h3>
            <p style={{ fontSize: "0.8125rem", color: "#aeaeb2", marginBottom: "1.25rem" }}>
              Full Stack Developer · AI Enthusiast · BSc MAICs Final Year
            </p>

            <p style={{ fontSize: "0.9375rem", color: "#3d3d3f", lineHeight: 1.7, marginBottom: "1rem" }}>
              I&apos;m a final-year BSc MAICs (Mathematics, Artificial Intelligence &amp; Computer Science)
              student who builds full stack web applications with a strong focus on clean UI,
              performance, and developer experience.
            </p>
            <p style={{ fontSize: "0.875rem", color: "#6e6e73", lineHeight: 1.65 }}>
              I enjoy turning complex problems into simple, elegant solutions and I&apos;m
              actively looking for opportunities where I can contribute, learn, and grow.
            </p>

            <div style={{ marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <a
                href="mailto:kammarisrivallichary@gmail.com"
                style={{ fontSize: "0.875rem", color: "#0071e3", textDecoration: "none", fontWeight: 500 }}
              >
                kammarisrivallichary@gmail.com
              </a>
              <span style={{ fontSize: "0.8125rem", color: "#aeaeb2" }}>
                India · Open to remote &amp; on-site
              </span>
            </div>
          </motion.div>

          {/* Timeline — gradient glass */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="glass-card-gradient"
            style={{ padding: "2rem" }}
          >
            <div className="label" style={{ marginBottom: "1.5rem" }}>My Journey</div>
            <div style={{ position: "relative" }}>
              {/* Gradient vertical line */}
              <div style={{ position: "absolute", left: "7px", top: "8px", bottom: "8px", width: "1px", background: "linear-gradient(180deg, transparent, rgba(0,113,227,0.22) 20%, rgba(94,92,230,0.22) 80%, transparent)" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={`${item.year}-${item.title}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.18 + i * 0.08 }}
                    style={{ display: "flex", gap: "1.25rem", paddingLeft: "1.75rem", position: "relative" }}
                  >
                    {/* Dot */}
                    <div style={{ position: "absolute", left: "3px", top: "5px", width: "9px", height: "9px", borderRadius: "50%", background: item.active ? "linear-gradient(135deg, #0071e3, #5e5ce6)" : "rgba(0,0,0,0.14)", boxShadow: item.active ? "0 0 0 3px rgba(0,113,227,0.15)" : "none", flexShrink: 0 }} />
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.2rem", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "0.6875rem", fontFamily: "monospace", color: "#aeaeb2" }}>{item.year}</span>
                        <span style={{ fontSize: "0.875rem", fontWeight: 600, color: item.active ? "#0071e3" : "#1d1d1f" }}>{item.title}</span>
                      </div>
                      <p style={{ fontSize: "0.8125rem", color: "#6e6e73", lineHeight: 1.55 }}>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Row 2: Education ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.2 }}
          style={{ marginBottom: "3rem" }}
        >
          <div className="label" style={{ marginBottom: "1.25rem" }}>Education</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
            {EDUCATION.map((edu, i) => {
              const Icon = edu.icon;
              return (
                <motion.div
                  key={edu.institution}
                  className={edu.current ? "glass-iridescent" : "glass-card"}
                  style={{ padding: "1.375rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.28 + i * 0.08 }}
                  whileHover={{ y: -2 }}
                >
                  {/* Gradient icon */}
                  <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: edu.gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 3px 10px rgba(0,113,227,0.20)" }}>
                    <Icon size={18} color="#fff" />
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.2rem" }}>
                      <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1d1d1f" }}>{edu.level}</span>
                      {edu.current && (
                        <span style={{ fontSize: "0.625rem", fontWeight: 600, padding: "0.15rem 0.5rem", borderRadius: "980px", background: "linear-gradient(135deg,#0071e3,#5e5ce6)", color: "#fff" }}>
                          Current
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: "0.8125rem", color: "#3d3d3f", fontWeight: 500, marginBottom: "0.2rem" }}>{edu.institution}</p>
                    <p style={{ fontSize: "0.75rem", color: "#aeaeb2" }}>{edu.year}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ── Row 3: What I Do ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.25 }}
        >
          <div className="label" style={{ marginBottom: "1.25rem" }}>What I Do</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
            {STRENGTHS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="glass-card"
                  style={{ padding: "1.375rem" }}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.32 + i * 0.055 }}
                  whileHover={{ y: -3 }}
                >
                  <div
                    className={item.color}
                    style={{ width: "36px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.875rem" }}
                  >
                    <Icon size={17} color={item.accent} />
                  </div>
                  <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1d1d1f", marginBottom: "0.375rem", lineHeight: 1.3 }}>
                    {item.label}
                  </div>
                  <p style={{ fontSize: "0.8125rem", color: "#6e6e73", lineHeight: 1.55 }}>
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
