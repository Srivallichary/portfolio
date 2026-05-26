"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";

const ROLES = [
  "Full Stack Developer",
  "AI & ML Enthusiast",
  "UI/UX Designer",
  "React & Next.js Dev",
  "Open to Work",
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  useEffect(() => {
    const phrase = ROLES[roleIndex];
    const speed = deleting ? 32 : 68;
    const pause = !deleting && charIdx === phrase.length ? 1800 : 0;
    const t = setTimeout(() => {
      if (!deleting && charIdx < phrase.length) {
        setDisplayed(phrase.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === phrase.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setDisplayed(phrase.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
      }
    }, pause || speed);
    return () => clearTimeout(t);
  }, [charIdx, deleting, roleIndex]);

  return (
    <section
      ref={ref}
      id="hero"
      className="bg-gradient-hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient orbs — behind everything */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(circle at 40% 40%, rgba(0,113,227,0.15) 0%, rgba(52,170,220,0.08) 45%, transparent 70%)", top: "-180px", right: "-180px" }} />
        <div style={{ position: "absolute", width: "550px", height: "550px", borderRadius: "50%", background: "radial-gradient(circle at 60% 60%, rgba(94,92,230,0.12) 0%, rgba(191,90,242,0.06) 45%, transparent 70%)", bottom: "-80px", left: "-120px" }} />
      </div>

      <motion.div
        className="container"
        style={{
          y,
          opacity,
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          /* Enough bottom padding so scroll cue never overlaps */
          paddingTop: "6rem",
          paddingBottom: "6rem",
        }}
      >
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "center" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.375rem 1rem 0.375rem 0.625rem", borderRadius: "980px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.80)", boxShadow: "0 2px 12px rgba(0,113,227,0.10), inset 0 1px 0 rgba(255,255,255,0.9)" }}>
            <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "linear-gradient(135deg, #0071e3, #34aadc)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Sparkles size={10} color="#fff" />
            </div>
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#1d1d1f", letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
              Available for hire · 2026
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-display"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.7 }}
          style={{ marginBottom: "0.875rem" }}
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text-iris">Srivalli</span>
        </motion.h1>

        {/* Typing role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.0 }}
          style={{ fontSize: "clamp(1.1rem, 2.6vw, 1.5rem)", fontWeight: 500, color: "#6e6e73", letterSpacing: "-0.01em", marginBottom: "1.25rem", height: "2rem", display: "flex", alignItems: "center", justifyContent: "center" }}
          aria-live="polite"
        >
          {displayed}
          <span style={{ display: "inline-block", width: "2px", height: "1.25rem", background: "linear-gradient(180deg, #0071e3, #5e5ce6)", marginLeft: "2px", borderRadius: "1px", animation: "blink 1s step-end infinite" }} aria-hidden="true" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 2.2 }}
          style={{ fontSize: "1rem", color: "#6e6e73", maxWidth: "500px", margin: "0 auto 2rem", lineHeight: 1.7 }}
        >
          BSc MAICs student building fast, accessible, and beautifully designed
          web applications — combining strong engineering with a sharp eye for design.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.4 }}
          style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}
        >
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary"
          >
            View Projects
          </button>
          <a
            href="/resume.pdf"
            download="Srivalli_Resume.pdf"
            className="btn-secondary"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            <Download size={15} />
            Download CV
          </a>
        </motion.div>

        {/* Skill chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 2.7 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", marginTop: "2.25rem" }}
        >
          {["React", "Next.js", "TypeScript", "Node.js", "Python", "AI / ML", "Valkey", "MongoDB"].map((t, i) => (
            <motion.span
              key={t}
              className="tag"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.8 + i * 0.06 }}
              whileHover={{ scale: 1.05, y: -1 }}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        {/* Stats — compact row, no extra margin that causes overlap */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 3.0 }}
          style={{ display: "flex", gap: "0.875rem", justifyContent: "center", marginTop: "2rem", flexWrap: "wrap" }}
        >
          {[
            { value: "6+", label: "Projects" },
            { value: "2+", label: "Years coding" },
            { value: "BSc", label: "MAICs · Final year" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{ padding: "0.75rem 1.25rem", borderRadius: "14px", background: "rgba(255,255,255,0.62)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.80)", boxShadow: "0 2px 10px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.9)", textAlign: "center" }}
            >
              <div style={{ fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.03em", background: "linear-gradient(135deg, #0071e3, #5e5ce6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "0.6875rem", color: "#6e6e73", marginTop: "0.1rem", whiteSpace: "nowrap" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue — absolutely positioned, won't overlap content */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.3 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="scroll-indicator"
        style={{ position: "absolute", bottom: "1.75rem", left: "50%", transform: "translateX(-50%)", background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem", color: "#aeaeb2", zIndex: 2 }}
        aria-label="Scroll to About"
      >
        <span style={{ fontSize: "0.625rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>Scroll</span>
        <ArrowDown size={13} />
      </motion.button>

      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </section>
  );
}
