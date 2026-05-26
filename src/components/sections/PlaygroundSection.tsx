"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Monitor, Server, Cpu, Palette, Zap, ShieldCheck } from "lucide-react";

const SERVICES = [
  { icon: Monitor,     title: "Frontend Development",    desc: "Pixel-perfect, responsive UIs with React and Next.js. Fast, accessible, production-ready.", points: ["React / Next.js App Router", "TypeScript & Tailwind CSS", "Framer Motion animations", "Core Web Vitals optimized"], gradient: "linear-gradient(135deg,#0071e3,#34aadc)", iconClass: "icon-blue",   accent: "#0071e3" },
  { icon: Server,      title: "Backend & APIs",           desc: "Scalable REST APIs and server-side logic with Node.js, Express, and cloud-ready databases.", points: ["Node.js / Express APIs", "MongoDB & PostgreSQL", "Authentication & JWT", "Vercel / Railway deploy"], gradient: "linear-gradient(135deg,#5e5ce6,#bf5af2)", iconClass: "icon-purple", accent: "#5e5ce6" },
  { icon: Cpu,         title: "AI Integration",           desc: "Adding intelligent features — chatbots, content generation, smart search, and more.", points: ["OpenAI & GPT-4 API", "LangChain pipelines", "Embeddings & vector search", "Python ML scripts"], gradient: "linear-gradient(135deg,#34aadc,#30d158)", iconClass: "icon-teal",   accent: "#34aadc" },
  { icon: Palette,     title: "UI/UX Design",             desc: "Clean, modern interface design in Figma — from wireframes to developer-ready specs.", points: ["Figma prototypes", "Design systems & tokens", "User flow mapping", "Handoff-ready specs"], gradient: "linear-gradient(135deg,#ff9f0a,#ff6b35)", iconClass: "icon-orange", accent: "#ff9f0a" },
  { icon: Zap,         title: "Performance Optimization", desc: "Auditing and improving load times, bundle sizes, and rendering performance.", points: ["Lighthouse audits", "Code splitting & lazy loading", "Image & font optimization", "SSR / SSG strategies"], gradient: "linear-gradient(135deg,#30d158,#34c759)", iconClass: "icon-green",  accent: "#30d158" },
  { icon: ShieldCheck, title: "Code Review & Consulting", desc: "Technical feedback on architecture, code quality, and best practices.", points: ["Architecture review", "Code quality feedback", "Tech stack advice", "Best practices audit"], gradient: "linear-gradient(135deg,#ff375f,#ff6b9d)", iconClass: "icon-pink",   accent: "#ff375f" },
];

export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="services" className="section bg-gradient-section">
      <div className="container">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65 }} style={{ marginBottom: "3.5rem" }}>
          <div className="label" style={{ marginBottom: "0.75rem" }}>Services</div>
          <h2 className="text-headline" style={{ maxWidth: "440px" }}>What I can build for you</h2>
          <p style={{ fontSize: "1.0625rem", color: "#6e6e73", marginTop: "0.875rem", maxWidth: "480px", lineHeight: 1.65 }}>
            Whether you need a full product, a specific feature, or a design overhaul — I can help.
          </p>
        </motion.div>

        {/* Services grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.title} className="glass-card-gradient" style={{ padding: "1.75rem" }} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }} whileHover={{ y: -4 }}>
                {/* Gradient icon */}
                <div style={{ width: "44px", height: "44px", borderRadius: "13px", background: service.gradient, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.125rem", boxShadow: `0 4px 14px ${service.accent}30` }}>
                  <Icon size={20} color="#fff" />
                </div>

                <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#1d1d1f", marginBottom: "0.5rem", lineHeight: 1.3 }}>{service.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#6e6e73", lineHeight: 1.6, marginBottom: "1.125rem" }}>{service.desc}</p>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                  {service.points.map(point => (
                    <li key={point} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem", color: "#6e6e73" }}>
                      <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: service.gradient, flexShrink: 0 }} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* CTA strip — iridescent glass */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay: 0.4 }} className="glass-iridescent" style={{ marginTop: "3rem", padding: "2rem 2.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1.25rem" }}>
          <div>
            <div style={{ fontSize: "1.0625rem", fontWeight: 600, color: "#1d1d1f", marginBottom: "0.25rem" }}>Have a project in mind?</div>
            <p style={{ fontSize: "0.9375rem", color: "#6e6e73" }}>Let&apos;s talk about what you need and how I can help.</p>
          </div>
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="btn-primary">
            Get in Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
}
