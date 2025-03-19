import { NextResponse } from "next/server";
import { getResumeData } from "@/controllers/resumeController";

export async function GET() {
  try {
    const data = await getResumeData();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching resume data:", error);
    return NextResponse.json(
      { error: "Failed to fetch resume data" },
      { status: 500 }
    );
  }
} 