import { NextRequest, NextResponse } from "next/server";
import { createInquiry } from "@/lib/data-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, courseInterest, message } = body;

    // Server-side validation
    if (!name || !email || !courseInterest || !message) {
      return NextResponse.json(
        { error: "Name, email, courseInterest, and message are required" },
        { status: 400 }
      );
    }

    const newInquiry = await createInquiry({
      name,
      email,
      phone: phone || "N/A",
      courseInterest,
      message
    });

    return NextResponse.json(newInquiry, { status: 201 });
  } catch (error) {
    console.error("API error creating inquiry:", error);
    return NextResponse.json({ error: "Failed to create inquiry record" }, { status: 500 });
  }
}
