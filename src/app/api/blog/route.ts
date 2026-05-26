import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";

/**
 * GET /api/blog
 * Returns published blog posts with optional search and category filter
 */
export async function GET(request: NextRequest) {
  try {
    const db = await connectToDatabase();

    if (!db) {
      return NextResponse.json({
        success: true,
        data: [],
        message: "MongoDB not configured",
      });
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") ?? "10");

    const query: Record<string, unknown> = { published: true };
    if (category && category !== "All") query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { tags: { $in: [new RegExp(search, "i")] } },
      ];
    }

    const posts = await BlogPost.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .select("-content") // Exclude full content from list view
      .lean();

    return NextResponse.json({ success: true, data: posts });
  } catch (error) {
    console.error("Blog API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/blog
 * Creates a new blog post (admin only)
 */
export async function POST(request: NextRequest) {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json(
        { success: false, message: "Database not available" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const post = await BlogPost.create(body);

    return NextResponse.json({ success: true, data: post }, { status: 201 });
  } catch (error) {
    console.error("Create blog post error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create post" },
      { status: 500 }
    );
  }
}
