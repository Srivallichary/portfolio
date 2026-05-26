import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Project from "@/models/Project";

/**
 * GET /api/projects
 * Returns all published projects, sorted by order
 */
export async function GET(request: NextRequest) {
  try {
    const db = await connectToDatabase();

    // If no DB connection, return placeholder data
    if (!db) {
      return NextResponse.json({
        success: true,
        data: [],
        message: "MongoDB not configured — using static data",
      });
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    const query: Record<string, unknown> = {};
    if (category && category !== "All") query.category = category;
    if (featured === "true") query.featured = true;

    const projects = await Project.find(query)
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    console.error("Projects API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/projects
 * Creates a new project (admin only — add auth middleware in production)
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
    const project = await Project.create(body);

    return NextResponse.json(
      { success: true, data: project },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create project" },
      { status: 500 }
    );
  }
}
