import type { Metadata } from "next";
import BlogListClient from "@/components/blog/BlogListClient";

export const metadata: Metadata = {
  title: "Blog | Thoughts & Explorations",
  description:
    "Essays and thoughts on AI, philosophy, astronomy, archaeology, and the intersections between them.",
};

/**
 * Blog listing page — server component wrapper
 */
export default function BlogPage() {
  return <BlogListClient />;
}
