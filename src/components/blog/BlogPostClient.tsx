"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import Link from "next/link";

const CONTENT: Record<
  string,
  {
    title: string;
    excerpt: string;
    category: string;
    tags: string[];
    readingTime: number;
    date: string;
    accent: string;
    content: string;
  }
> = {
  "nextjs-app-router-guide": {
    title: "Next.js App Router: A Practical Guide for 2025",
    excerpt:
      "Everything you need to know about the App Router — layouts, server components, data fetching patterns, and common pitfalls to avoid.",
    category: "Next.js",
    tags: ["Next.js", "React", "App Router", "Server Components"],
    readingTime: 8,
    date: "January 12, 2025",
    accent: "#0071e3",
    content: `## What Changed with the App Router

The Next.js App Router (introduced in v13, stable in v14) is a fundamental shift in how you build Next.js applications. Instead of the pages directory, you now use an app directory with a file-based routing system that supports React Server Components by default.

## Server Components vs Client Components

This is the most important concept to understand. By default, every component in the app directory is a **Server Component** — it runs only on the server, has zero JavaScript sent to the client, and can directly access databases and APIs.

To opt into client-side interactivity, add **"use client"** at the top of the file. Only do this when you need state, effects, or browser APIs.

## Layouts and Nested Routing

The app directory uses a layout.tsx file at each level to define shared UI. Layouts persist across navigation — they don't re-render when the route changes. This is great for sidebars, navbars, and persistent state.

## Data Fetching

In Server Components, you can fetch data directly with async/await — no useEffect, no loading states, no client-side waterfalls.

For dynamic data, use the fetch API with cache options. For static data, fetch runs at build time. For revalidation, use next: { revalidate: 60 } to refresh every 60 seconds.

## Common Pitfalls

The biggest mistake is adding "use client" to everything. Start server-side and only move to the client when you actually need interactivity. Keep your client components small and push them to the leaves of your component tree.

Another common issue is trying to use server-only features (like database calls) inside client components. If you need data in a client component, fetch it in a server component and pass it as props.

## Conclusion

The App Router is genuinely better once you understand the mental model. Server Components make your app faster by default, and the nested layout system is more powerful than the old pages approach. Take the time to learn it properly — it's worth it.`,
  },
  "building-ai-features-openai": {
    title: "Building Real AI Features with the OpenAI API",
    excerpt:
      "A hands-on walkthrough of integrating GPT-4 into a Next.js app — streaming responses, prompt engineering, and handling edge cases.",
    category: "AI",
    tags: ["OpenAI", "GPT-4", "Next.js", "AI Integration"],
    readingTime: 6,
    date: "December 28, 2024",
    accent: "#5e5ce6",
    content: `## Getting Started

The OpenAI API is straightforward to integrate, but building features that actually work well in production requires more thought than just calling the API and displaying the response.

## Setting Up the API Route

In Next.js, create an API route at app/api/chat/route.ts. Never call the OpenAI API directly from the client — your API key would be exposed. Always proxy through a server-side route.

Install the SDK: npm install openai

## Streaming Responses

For chat-like features, streaming is essential. Nobody wants to stare at a loading spinner for 10 seconds. The OpenAI SDK supports streaming natively, and Next.js supports streaming responses via the Web Streams API.

Use stream: true in your API call, then pipe the response back to the client. On the frontend, use the ReadableStream API to read chunks as they arrive and update your UI incrementally.

## Prompt Engineering

The quality of your output depends heavily on your system prompt. Be specific about the role, format, and constraints. If you want JSON output, say so explicitly and provide an example. If you want a specific tone, describe it.

Always include error handling for cases where the model doesn't follow your format instructions — it happens.

## Handling Edge Cases

Rate limits, token limits, and network errors are all real. Implement retry logic with exponential backoff. Set a maximum token limit to control costs. Validate and sanitize user input before sending it to the API.

## Cost Management

GPT-4 is expensive at scale. Cache responses where possible. Use GPT-3.5-turbo for simpler tasks. Implement usage limits per user. Monitor your spend in the OpenAI dashboard.

## Conclusion

AI features can add real value to your product, but they require careful engineering. Focus on the user experience — streaming, error states, and graceful degradation matter as much as the AI output itself.`,
  },
  "typescript-tips-react": {
    title: "10 TypeScript Patterns Every React Developer Should Know",
    excerpt:
      "Practical TypeScript patterns that make your React code safer, more readable, and easier to maintain.",
    category: "TypeScript",
    tags: ["TypeScript", "React", "Patterns", "Best Practices"],
    readingTime: 5,
    date: "December 10, 2024",
    accent: "#34aadc",
    content: `## Why TypeScript in React?

TypeScript catches bugs at compile time, makes refactoring safer, and serves as living documentation. Once you're used to it, going back to plain JavaScript feels like coding without a safety net.

## 1. Type Your Props Explicitly

Always define an interface or type for your component props. Avoid using any. If a prop is optional, mark it with ?.

## 2. Use ComponentProps for Extending HTML Elements

When building wrapper components, use React.ComponentProps<'button'> to inherit all native HTML attributes. This way your Button component automatically accepts all the props a native button does.

## 3. Generic Components

When a component works with different data types, make it generic. A List<T> component that renders any array of items is far more reusable than one typed to a specific shape.

## 4. Discriminated Unions for State

Instead of multiple boolean flags, use a discriminated union for component state. type Status = 'idle' | 'loading' | 'success' | 'error' is cleaner and safer than three separate booleans.

## 5. Type Guards

Use type guards to narrow types at runtime. A function like isError(value: unknown): value is Error lets TypeScript know the type inside the if block.

## 6. Readonly for Props

Mark props as Readonly<T> to prevent accidental mutation. This is especially useful for arrays and objects passed as props.

## 7. Utility Types

Learn the built-in utility types: Partial<T>, Required<T>, Pick<T, K>, Omit<T, K>, and Record<K, V>. They save you from writing repetitive type definitions.

## 8. Type the useRef Hook

When using useRef for DOM elements, type it correctly: useRef<HTMLInputElement>(null). This gives you proper autocomplete on the ref.current object.

## 9. Avoid Type Assertions

Avoid using as Type unless you have no other option. Type assertions bypass TypeScript's checks and can hide real bugs. Prefer proper typing or type guards.

## 10. Strict Mode

Enable strict: true in your tsconfig.json. It enables stricter checks that catch more bugs. Yes, it's more work upfront — but it's worth it.

## Conclusion

TypeScript in React is an investment that pays off quickly. Start with these patterns and you'll write safer, more maintainable code from day one.`,
  },
};

export default function BlogPostClient({ slug }: { slug: string }) {
  const post = CONTENT[slug];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!post) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f5f7",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              color: "#aeaeb2",
              marginBottom: "1rem",
            }}
          >
            404
          </div>
          <h1
            style={{
              fontSize: "1.375rem",
              fontWeight: 600,
              color: "#1d1d1f",
              marginBottom: "0.5rem",
            }}
          >
            Article not found
          </h1>
          <p
            style={{
              color: "#6e6e73",
              marginBottom: "1.5rem",
              fontSize: "0.9375rem",
            }}
          >
            This article doesn&apos;t exist yet.
          </p>
          <Link href="/blog" className="btn-secondary">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const renderContent = (text: string) =>
    text
      .trim()
      .split("\n")
      .map((line, i) => {
        if (line.startsWith("## "))
          return (
            <h2
              key={i}
              style={{
                fontSize: "1.375rem",
                fontWeight: 600,
                color: "#1d1d1f",
                letterSpacing: "-0.015em",
                marginTop: "2.5rem",
                marginBottom: "0.875rem",
              }}
            >
              {line.replace("## ", "")}
            </h2>
          );
        if (line.trim() === "") return <div key={i} style={{ height: "0.375rem" }} />;
        const html = line
          .replace(
            /\*\*(.*?)\*\*/g,
            '<strong style="color:#1d1d1f;font-weight:600">$1</strong>'
          )
          .replace(/\*(.*?)\*/g, "<em>$1</em>");
        return (
          <p
            key={i}
            style={{
              fontSize: "1.0625rem",
              color: "#3d3d3f",
              lineHeight: 1.75,
              marginBottom: "0.625rem",
            }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      });

  return (
    <>
      {mounted && (
        <motion.div
          className="reading-progress"
          style={{ scaleX }}
          aria-hidden="true"
        />
      )}

      <article
        style={{
          minHeight: "100vh",
          background: "#f5f5f7",
          paddingTop: "6rem",
          paddingBottom: "5rem",
        }}
      >
        <div className="container" style={{ maxWidth: "700px" }}>
          {/* Back */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: "2.5rem" }}
          >
            <Link
              href="/blog"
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
              <ArrowLeft size={14} /> All articles
            </Link>
          </motion.div>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            style={{ marginBottom: "3rem" }}
          >
            <span
              className="tag"
              style={{
                background: `${post.accent}10`,
                borderColor: `${post.accent}20`,
                color: post.accent,
                marginBottom: "1.25rem",
                display: "inline-flex",
              }}
            >
              {post.category}
            </span>

            <h1
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                color: "#1d1d1f",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                marginBottom: "1rem",
                marginTop: "0.75rem",
              }}
            >
              {post.title}
            </h1>

            <p
              style={{
                fontSize: "1.125rem",
                color: "#6e6e73",
                lineHeight: 1.65,
                marginBottom: "1.5rem",
              }}
            >
              {post.excerpt}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                fontSize: "0.8125rem",
                color: "#aeaeb2",
                paddingBottom: "1.5rem",
                borderBottom: "1px solid rgba(0,0,0,0.07)",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                }}
              >
                <Calendar size={12} />
                {post.date}
              </span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                }}
              >
                <Clock size={12} />
                {post.readingTime} min read
              </span>
            </div>
          </motion.header>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            {renderContent(post.content)}
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              marginTop: "3.5rem",
              paddingTop: "2rem",
              borderTop: "1px solid rgba(0,0,0,0.07)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginBottom: "2rem",
              }}
            >
              {post.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <Link href="/blog" className="btn-secondary">
              <ArrowLeft size={14} /> More articles
            </Link>
          </motion.div>
        </div>
      </article>
    </>
  );
}
