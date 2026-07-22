import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://oicuhvgyzhxwtwnnhplr.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9pY3Vodmd5emh4d3R3bm5ocGxyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ3NDM1MDksImV4cCI6MjEwMDMxOTUwOX0.G99HkVfCSymQZhPpFANdQ6L8eqeH85MGAOyRckGM7hI";

const cleanSupabaseUrl = supabaseUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/$/, "");

export const supabase = createClient(cleanSupabaseUrl, supabaseAnonKey);
