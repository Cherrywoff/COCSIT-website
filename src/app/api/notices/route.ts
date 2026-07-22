import { NextRequest, NextResponse } from "next/server";
import { getNotices } from "@/lib/data-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;

  try {
    const data = await getNotices(category);
    return NextResponse.json(data);
  } catch (error) {
    console.error("API error fetching notices:", error);
    return NextResponse.json({ error: "Failed to fetch notices" }, { status: 500 });
  }
}
