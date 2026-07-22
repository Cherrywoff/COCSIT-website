import { NextRequest, NextResponse } from "next/server";
import { getCourses } from "@/lib/data-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const deptCode = searchParams.get("deptCode") || undefined;

  try {
    const data = await getCourses(deptCode);
    return NextResponse.json(data);
  } catch (error) {
    console.error("API error fetching courses:", error);
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 });
  }
}
