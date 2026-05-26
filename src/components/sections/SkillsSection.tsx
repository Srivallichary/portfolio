"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const CATEGORIES = [
  { id: "frontend", label: "Frontend",   gradient: "linear-gradient(135deg,#0071e3,#34aadc)", skills: [{ name: "React / Next.js", level: 88 },{ name: "TypeScript", level: 82 },{ name: "Tailwind CSS", level: 90 },{ name: "Framer Motion", level: 75 },{ name: "HTML & CSS", level: 92 }] },
  { id: "backend",  label: "Backend",    gradient: "linear-gradient(135deg,#5e5ce6,#bf5af2)", skills: [{ name: "Node.js / Express", level: 78 },{ name: "Python", level: 80 },{ name: "REST APIs", level: 85 },{ name: "MongoDB", level: 74 },{ name: "PostgreSQL", level: 62 }] },
  { id: "design",   label: "Design",     gradient: "linear-gradient(135deg,#ff375f,#ff9f0a)", skills: [{ name: "Figma", level: 85 },{ name: "UI/UX Design", level: 80 },{ name: "Design Systems", level: 74 },{ name: "Prototyping", level: 78 },{ name: "Responsive Design", level: 90 }] },
  { id: "ai",       label: "AI & Tools", gradient: "linear-gradient(135deg,#30d158,#34aadc)", skills: [{ name: "OpenAI API", level: 82 },{ name: "LangChain", level: 65 },{ name: "Hugging Face", level: 68 },{ name: "Git & GitHub", level: 88 },{ name: "Docker (basics)", level: 52 }] },
];

export default function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section ref={ref} id="skills" className="section bg-gradient-section">
      <div className="container">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65 }} style={{ marginBottom: "3.5rem" }}>
          <div className="label" style={{ marginBottom: "0.75rem" }}>Skills</div>
          <h2 className="text-headline">My technical toolkit</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", alignItems: "start" }}>

          {/* Category selector */}
          <motion.div initial={{ opacity: 0, x: -18 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.65, delay: 0.1 }} style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {CATEGORIES.map((cat, i) => (
              <button key={cat.id} onClick={() => setActive(i)} aria-pressed={active === i}
                style={{ display: "flex", alignItems: "center", gap: "0.875rem", padding: "0.875rem 1.125rem", borderRadius: "16px", border: "1px solid", borderColor: active === i ? "rgba(255,255,255,0.80)" : "rgba(255,255,255,0.60)", background: active === i ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.48)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", cursor: "pointer", transition: "all 0.2s", textAlign: "left", boxShadow: active === i ? "0 4px 20px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)" : "0 1px 4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.7)" }}>
                {/* Gradient dot */}
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: cat.gradient, flexShrink: 0, boxShadow: active === i ? "0 0 8px rgba(0,113,227,0.4)" : "none" }} />
                <span style={{ fontSize: "0.9375rem", fontWeight: 600, color: active === i ? "#1d1d1f" : "#6e6e73", flex: 1 }}>{cat.label}</span>
                <span style={{ fontSize: "0.75rem", color: "#aeaeb2" }}>{cat.skills.length}</span>
              </button>
            ))}

            {/* Learning note — gradient glass */}
            <div style={{ marginTop: "0.5rem", padding: "1.125rem", borderRadius: "16px", background: "linear-gradient(135deg, rgba(0,113,227,0.08), rgba(94,92,230,0.06))", border: "1px solid rgba(0,113,227,0.16)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7)" }}>
              <p style={{ fontSize: "0.8125rem", color: "#0071e3", fontWeight: 600, marginBottom: "0.25rem" }}>Always learning</p>
              <p style={{ fontSize: "0.8125rem", color: "#6e6e73", lineHeight: 1.55 }}>Deepening skills in system design, cloud deployment, and advanced AI integration.</p>
            </div>
          </motion.div>

          {/* Skill bars — iridescent glass */}
          <motion.div key={active} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="glass-iridescent" style={{ padding: "2rem" }}>
            {/* Gradient header bar */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.75rem" }}>
              <div style={{ width: "32px", height: "4px", borderRadius: "2px", background: CATEGORIES[active].gradient }} />
              <h3 style={{ fontSize: "1.0625rem", fontWeight: 600, color: "#1d1d1f" }}>{CATEGORIES[active].label}</h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {CATEGORIES[active].skills.map((skill, i) => (
                <motion.div key={skill.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "#1d1d1f" }}>{skill.name}</span>
                    <span style={{ fontSize: "0.75rem", color: "#aeaeb2", fontFamily: "monospace" }}>{skill.level}%</span>
                  </div>
                  <div className="skill-track">
                    <motion.div className="skill-fill" style={{ background: CATEGORIES[active].gradient }} initial={{ width: 0 }} animate={inView ? { width: `${skill.level}%` } : { width: 0 }} transition={{ duration: 1.1, delay: 0.2 + i * 0.1, ease: "easeOut" }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
