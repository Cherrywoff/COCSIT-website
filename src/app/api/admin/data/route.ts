import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

// Auth helper to verify requesting user role is ADMIN
async function verifyAdmin(request: NextRequest) {
  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) return null;
    const adminId = authHeader.replace("Bearer ", "");
    
    const { data: profile, error } = await supabaseAdmin
      .from("UserProfile")
      .select("role")
      .eq("id", adminId)
      .eq("role", "ADMIN")
      .maybeSingle();

    if (error || !profile) return null;
    return profile;
  } catch {
    return null;
  }
}

// CREATE Record
export async function POST(request: NextRequest) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: "Access Denied: Administrative privileges required" }, { status: 403 });
  }

  try {
    const { table, data } = await request.json();
    if (!table || !data) {
      return NextResponse.json({ error: "Missing parameters 'table' or 'data'" }, { status: 400 });
    }

    // Auto-generate ID if not provided (text keys)
    if (!data.id) {
      data.id = `${table.toLowerCase()}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    }

    const { data: inserted, error } = await supabaseAdmin
      .from(table)
      .insert([data])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(inserted, { status: 201 });
  } catch (error) {
    console.error("CRUD POST error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// UPDATE Record
export async function PUT(request: NextRequest) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: "Access Denied: Administrative privileges required" }, { status: 403 });
  }

  try {
    const { table, id, data } = await request.json();
    if (!table || !id || !data) {
      return NextResponse.json({ error: "Missing parameters 'table', 'id' or 'data'" }, { status: 400 });
    }

    const { data: updated, error } = await supabaseAdmin
      .from(table)
      .update(data)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("CRUD PUT error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// DELETE Record
export async function DELETE(request: NextRequest) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: "Access Denied: Administrative privileges required" }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const table = searchParams.get("table");
    const id = searchParams.get("id");

    if (!table || !id) {
      return NextResponse.json({ error: "Missing parameters 'table' or 'id'" }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from(table)
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CRUD DELETE error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
