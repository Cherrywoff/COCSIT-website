import { NextRequest, NextResponse } from "next/server";
import { getDownloads } from "@/lib/data-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;

  try {
    const data = await getDownloads(category);
    return NextResponse.json(data);
  } catch (error) {
    console.error("API error fetching downloads:", error);
    return NextResponse.json({ error: "Failed to fetch downloads list" }, { status: 500 });
  }
}
