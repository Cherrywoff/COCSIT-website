import { NextRequest, NextResponse } from "next/server";
import { getDepartments } from "@/lib/data-service";

export async function GET(request: NextRequest) {
  try {
    const data = await getDepartments();
    return NextResponse.json(data);
  } catch (error) {
    console.error("API error fetching departments:", error);
    return NextResponse.json({ error: "Failed to fetch departments" }, { status: 500 });
  }
}
