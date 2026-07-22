import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://oicuhvgyzhxwtwnnhplr.supabase.co";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9pY3Vodmd5emh4d3R3bm5ocGxyIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NDc0MzUwOSwiZXhwIjoyMTAwMzE5NTA5fQ.tIKX3SecyPHHvtGahYaykwNL-exRs2fYwoJx3U_EZck";

const cleanSupabaseUrl = supabaseUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/$/, "");

// Bypasses Row Level Security (RLS) for server-side admin mutations
export const supabaseAdmin = createClient(cleanSupabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});
