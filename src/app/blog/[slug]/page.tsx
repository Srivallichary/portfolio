import type { Metadata } from "next";
import BlogPostClient from "@/components/blog/BlogPostClient";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Blog Post | ${slug.replace(/-/g, " ")}`,
    description: "Read this blog post on the portfolio.",
  };
}

/**
 * Individual blog post page
 */
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  return <BlogPostClient slug={slug} />;
}
