"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["All", "Next.js", "AI", "TypeScript", "CSS / Design", "Node.js", "Career"];

const POSTS = [
  { id: "1", slug: "nextjs-app-router-guide", title: "Next.js App Router: A Practical Guide for 2025", excerpt: "Everything you need to know about the App Router — layouts, server components, data fetching patterns, and common pitfalls to avoid.", category: "Next.js", readingTime: 8, date: "Jan 12, 2025", accent: "#0071e3" },
  { id: "2", slug: "building-ai-features-openai", title: "Building Real AI Features with the OpenAI API", excerpt: "A hands-on walkthrough of integrating GPT-4 into a Next.js app — streaming responses, prompt engineering, and handling edge cases.", category: "AI", readingTime: 6, date: "Dec 28, 2024", accent: "#5e5ce6" },
  { id: "3", slug: "typescript-tips-react", title: "10 TypeScript Patterns Every React Developer Should Know", excerpt: "Practical TypeScript patterns that make your React code safer, more readable, and easier to maintain — with real examples.", category: "TypeScript", readingTime: 5, date: "Dec 10, 2024", accent: "#34aadc" },
  { id: "4", slug: "css-glassmorphism-production", title: "Glassmorphism in Production: What Actually Works", excerpt: "How to implement Apple-style glass UI that looks great, performs well, and degrades gracefully across browsers.", category: "CSS / Design", readingTime: 4, date: "Nov 22, 2024", accent: "#30d158" },
  { id: "5", slug: "nodejs-api-best-practices", title: "Node.js REST API Best Practices in 2025", excerpt: "Structure, error handling, validation, authentication, and deployment patterns for production-grade Node.js APIs.", category: "Node.js", readingTime: 7, date: "Nov 5, 2024", accent: "#ff9f0a" },
  { id: "6", slug: "portfolio-that-gets-hired", title: "How to Build a Portfolio That Actually Gets You Hired", excerpt: "What hiring managers and clients actually look for — and how to structure your projects, writing, and presentation to stand out.", category: "Career", readingTime: 5, date: "Oct 18, 2024", accent: "#ff375f" },
];

export default function BlogListClient() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = POSTS.filter((p) => {
    const matchCat = cat === "All" || p.category === cat;
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f7",
        paddingTop: "6rem",
        paddingBottom: "5rem",
      }}
    >
      <div className="container">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: "2.5rem" }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.375rem",
              fontSize: "0.875rem",
              color: "#6e6e73",
              textDecoration: "none",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#1d1d1f")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#6e6e73")
            }
          >
            <ArrowLeft size={14} /> Back to portfolio
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          style={{ marginBottom: "3rem" }}
        >
          <div className="label" style={{ marginBottom: "0.75rem" }}>
            Blog
          </div>
          <h1 className="text-headline" style={{ marginBottom: "0.75rem" }}>
            Writing &amp; Tutorials
          </h1>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "#6e6e73",
              maxWidth: "460px",
              lineHeight: 1.65,
            }}
          >
            Practical articles on React, Next.js, TypeScript, AI integration,
            and building things that ship.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{ position: "relative", maxWidth: "360px", marginBottom: "1.5rem" }}
        >
          <Search
            size={14}
            style={{
              position: "absolute",
              left: "0.875rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#aeaeb2",
            }}
          />
          <input
            type="search"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              paddingLeft: "2.375rem",
              paddingRight: "1rem",
              paddingTop: "0.625rem",
              paddingBottom: "0.625rem",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.85)",
              border: "1px solid rgba(0,0,0,0.09)",
              fontSize: "0.9375rem",
              color: "#1d1d1f",
              outline: "none",
              fontFamily: "inherit",
            }}
            aria-label="Search articles"
          />
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "2.5rem",
          }}
        >
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              style={{
                padding: "0.375rem 0.875rem",
                borderRadius: "980px",
                fontSize: "0.875rem",
                fontWeight: 500,
                border: "1px solid",
                borderColor:
                  cat === c ? "rgba(0,113,227,0.3)" : "rgba(0,0,0,0.08)",
                background:
                  cat === c
                    ? "rgba(0,113,227,0.07)"
                    : "rgba(255,255,255,0.75)",
                color: cat === c ? "#0071e3" : "#6e6e73",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "5rem 0",
              color: "#aeaeb2",
              fontSize: "0.9375rem",
            }}
          >
            No articles found.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  style={{
                    textDecoration: "none",
                    display: "block",
                    height: "100%",
                  }}
                >
                  <div
                    className="glass-card"
                    style={{
                      padding: "1.5rem",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: "100px",
                        borderRadius: "10px",
                        background: `linear-gradient(135deg, ${post.accent}12, ${post.accent}04)`,
                        border: `1px solid ${post.accent}14`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "1.125rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "2.25rem",
                          fontWeight: 700,
                          color: post.accent,
                          opacity: 0.16,
                        }}
                      >
                        {post.title[0]}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "0.625rem",
                      }}
                    >
                      <span
                        className="tag"
                        style={{
                          background: `${post.accent}10`,
                          borderColor: `${post.accent}18`,
                          color: post.accent,
                          fontSize: "0.6875rem",
                        }}
                      >
                        {post.category}
                      </span>
                      <span
                        style={{
                          fontSize: "0.6875rem",
                          color: "#aeaeb2",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.2rem",
                        }}
                      >
                        <Clock size={10} />
                        {post.readingTime}m
                      </span>
                      <span
                        style={{
                          fontSize: "0.6875rem",
                          color: "#aeaeb2",
                          marginLeft: "auto",
                        }}
                      >
                        {post.date}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontSize: "0.9375rem",
                        fontWeight: 600,
                        color: "#1d1d1f",
                        lineHeight: 1.35,
                        marginBottom: "0.5rem",
                        flex: 1,
                      }}
                    >
                      {post.title}
                    </h2>
                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "#6e6e73",
                        lineHeight: 1.55,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
