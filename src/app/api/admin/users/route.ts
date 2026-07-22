import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import crypto from "crypto";

// Security verification using the custom admin session ID
async function verifyAdmin(request: NextRequest) {
  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) return null;

    const adminId = authHeader.replace("Bearer ", "");
    
    // Query database directly to confirm this ID belongs to an ADMIN
    const { data: adminProfile, error } = await supabaseAdmin
      .from("UserProfile")
      .select("role")
      .eq("id", adminId)
      .eq("role", "ADMIN")
      .maybeSingle();

    if (error || !adminProfile) return null;
    return adminProfile;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    // 1. Authorize - Verify requesting user is an ADMIN
    const admin = await verifyAdmin(request);
    if (!admin) {
      return NextResponse.json({ error: "Access Denied: Administrative rights required" }, { status: 403 });
    }

    // 2. Parse request payload
    const body = await request.json();
    const { email, password, name, role } = body;

    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: "Name, email, password, and role are required fields" },
        { status: 400 }
      );
    }

    const validRoles = ["ADMIN", "PRINCIPAL", "HOD", "TEACHER", "STUDENT"];
    if (!validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid user role specified" }, { status: 400 });
    }

    // 3. Create record directly in public.UserProfile table (with UUID and plaintext password)
    const newUserId = crypto.randomUUID();
    const { data: userProfile, error: profileCreateError } = await supabaseAdmin
      .from("UserProfile")
      .insert([
        {
          id: newUserId,
          name,
          email,
          role,
          password, // plaintext password stored directly in user-facing table
        },
      ])
      .select()
      .single();

    if (profileCreateError) {
      console.error("UserProfile insert error:", profileCreateError);
      return NextResponse.json({ error: profileCreateError.message || "Failed to create user profile" }, { status: 500 });
    }

    return NextResponse.json(userProfile, { status: 201 });
  } catch (error) {
    console.error("API error creating user:", error);
    return NextResponse.json({ error: "Failed to process user creation request" }, { status: 500 });
  }
}
