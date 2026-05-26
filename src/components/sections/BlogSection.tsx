"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const POSTS = [
  { id: "1", slug: "nextjs-app-router-guide",      title: "Next.js App Router: A Practical Guide for 2025",                  excerpt: "Everything you need to know about the App Router — layouts, server components, data fetching patterns, and common pitfalls.", category: "Next.js",      readingTime: 8, date: "Jan 12, 2025", gradient: "linear-gradient(135deg,#0071e3,#34aadc)", accent: "#0071e3" },
  { id: "2", slug: "building-ai-features-openai",  title: "Building Real AI Features with the OpenAI API",                   excerpt: "A hands-on walkthrough of integrating GPT-4 into a Next.js app — streaming responses, prompt engineering, and edge cases.",  category: "AI",           readingTime: 6, date: "Dec 28, 2024", gradient: "linear-gradient(135deg,#5e5ce6,#bf5af2)", accent: "#5e5ce6" },
  { id: "3", slug: "typescript-tips-react",         title: "10 TypeScript Patterns Every React Developer Should Know",        excerpt: "Practical TypeScript patterns that make your React code safer, more readable, and easier to maintain — with real examples.",   category: "TypeScript",   readingTime: 5, date: "Dec 10, 2024", gradient: "linear-gradient(135deg,#34aadc,#30d158)", accent: "#34aadc" },
  { id: "4", slug: "css-glassmorphism-production",  title: "Glassmorphism in Production: What Actually Works",               excerpt: "How to implement Apple-style glass UI that looks great, performs well, and degrades gracefully across browsers.",              category: "CSS / Design", readingTime: 4, date: "Nov 22, 2024", gradient: "linear-gradient(135deg,#ff9f0a,#ff375f)", accent: "#ff9f0a" },
];

export default function BlogSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [featured, ...rest] = POSTS;

  return (
    <section ref={ref} id="blog" className="section bg-white-section">
      <div className="container">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65 }} style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="label" style={{ marginBottom: "0.75rem" }}>Blog</div>
            <h2 className="text-headline">Writing &amp; tutorials</h2>
          </div>
          <Link href="/blog" className="btn-ghost" style={{ whiteSpace: "nowrap" }}>All posts <ArrowUpRight size={15} /></Link>
        </motion.div>

        {/* Featured — iridescent glass */}
        <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay: 0.1 }} style={{ marginBottom: "1.25rem" }}>
          <Link href={`/blog/${featured.slug}`} style={{ textDecoration: "none", display: "block" }}>
            <div className="glass-iridescent" style={{ padding: "2rem", display: "flex", gap: "2rem", alignItems: "center", flexWrap: "wrap" }}>
              {/* Gradient block */}
              <div style={{ width: "190px", minWidth: "150px", height: "130px", borderRadius: "16px", background: featured.gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative", overflow: "hidden", boxShadow: `0 6px 24px ${featured.accent}30` }}>
                <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.12)" }} />
                <span style={{ fontSize: "2.75rem", fontWeight: 700, color: "rgba(255,255,255,0.55)", position: "relative", zIndex: 1 }}>{featured.title[0]}</span>
              </div>

              <div style={{ flex: 1, minWidth: "200px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.875rem", flexWrap: "wrap" }}>
                  <span className="tag" style={{ background: `${featured.accent}12`, borderColor: `${featured.accent}22`, color: featured.accent }}>{featured.category}</span>
                  <span style={{ fontSize: "0.75rem", color: "#aeaeb2", display: "flex", alignItems: "center", gap: "0.25rem" }}><Clock size={11} />{featured.readingTime} min read</span>
                  <span style={{ fontSize: "0.75rem", color: "#aeaeb2" }}>{featured.date}</span>
                </div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#1d1d1f", letterSpacing: "-0.015em", lineHeight: 1.3, marginBottom: "0.75rem" }}>{featured.title}</h3>
                <p style={{ fontSize: "0.9375rem", color: "#6e6e73", lineHeight: 1.62 }}>{featured.excerpt}</p>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Other posts — gradient glass cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1.25rem" }}>
          {rest.map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: 0.2 + i * 0.08 }}>
              <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                <div className="glass-card-gradient" style={{ padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column" }}>
                  <div style={{ width: "100%", height: "90px", borderRadius: "12px", background: post.gradient, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.125rem", position: "relative", overflow: "hidden", boxShadow: `0 4px 16px ${post.accent}25` }}>
                    <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.12)" }} />
                    <span style={{ fontSize: "1.875rem", fontWeight: 700, color: "rgba(255,255,255,0.55)", position: "relative", zIndex: 1 }}>{post.title[0]}</span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
                    <span className="tag" style={{ background: `${post.accent}12`, borderColor: `${post.accent}20`, color: post.accent, fontSize: "0.6875rem" }}>{post.category}</span>
                    <span style={{ fontSize: "0.6875rem", color: "#aeaeb2", display: "flex", alignItems: "center", gap: "0.2rem" }}><Clock size={10} />{post.readingTime}m</span>
                  </div>

                  <h3 style={{ fontSize: "0.9375rem", fontWeight: 600, color: "#1d1d1f", lineHeight: 1.35, marginBottom: "0.5rem", flex: 1 }}>{post.title}</h3>
                  <p style={{ fontSize: "0.8125rem", color: "#6e6e73", lineHeight: 1.55, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{post.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
