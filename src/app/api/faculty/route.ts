import { NextRequest, NextResponse } from "next/server";
import { getFaculty } from "@/lib/data-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const deptCode = searchParams.get("deptCode") || undefined;

  try {
    const data = await getFaculty(deptCode);
    return NextResponse.json(data);
  } catch (error) {
    console.error("API error fetching faculty:", error);
    return NextResponse.json({ error: "Failed to fetch faculty list" }, { status: 500 });
  }
}
