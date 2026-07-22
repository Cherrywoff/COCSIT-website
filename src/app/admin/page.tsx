"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Users, Building2, GraduationCap, Inbox, Loader2, ArrowRight, UserPlus, Calendar, Mail, Phone, Clock, FileSpreadsheet } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Stats {
  usersCount: number;
  deptsCount: number;
  coursesCount: number;
  inquiriesCount: number;
}

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseInterest: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats>({
    usersCount: 0,
    deptsCount: 0,
    coursesCount: 0,
    inquiriesCount: 0,
  });
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    try {
      // 1. Fetch Users Count
      const { count: usersCount } = await supabase
        .from("UserProfile")
        .select("*", { count: "exact", head: true });

      // 2. Fetch Departments Count
      const { count: deptsCount } = await supabase
        .from("Department")
        .select("*", { count: "exact", head: true });

      // 3. Fetch Courses Count
      const { count: coursesCount } = await supabase
        .from("Course")
        .select("*", { count: "exact", head: true });

      // 4. Fetch Pending Inquiries Count
      const { count: inquiriesCount } = await supabase
        .from("Inquiry")
        .select("*", { count: "exact", head: true })
        .eq("status", "Pending");

      // 5. Fetch Recent 5 Inquiries
      const { data: recentInquiries } = await supabase
        .from("Inquiry")
        .select("*")
        .order("createdAt", { ascending: false })
        .limit(5);

      setStats({
        usersCount: usersCount || 0,
        deptsCount: deptsCount || 0,
        coursesCount: coursesCount || 0,
        inquiriesCount: inquiriesCount || 0,
      });

      if (recentInquiries) {
        setInquiries(recentInquiries);
      }
    } catch (err) {
      console.error("Error loading dashboard stats:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("cocsit_admin_user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.role === "STUDENT") {
        router.replace("/admin/profile");
        return;
      }
    }
    fetchDashboardData();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from("Inquiry")
        .update({ status: newStatus })
        .eq("id", id);

      if (!error) {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq))
        );
        // Recalculate pending inquiries count
        fetchDashboardData();
      }
    } catch (err) {
      console.error("Error updating inquiry status:", err);
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="w-8 h-8 text-brand-gold animate-spin" />
        <span className="text-sm text-zinc-500 font-medium">Aggregating database stats...</span>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Welcome Banner */}
      <div className="space-y-1">
        <h1 className="font-display font-black text-3xl text-white tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-zinc-500 text-sm">
          Welcome back to the college control panel. Here is an overview of active registrations and admissions.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Registered Users", value: stats.usersCount, icon: Users, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
          { label: "Departments", value: stats.deptsCount, icon: Building2, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
          { label: "Courses Catalog", value: stats.coursesCount, icon: GraduationCap, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
          { label: "Pending Inquiries", value: stats.inquiriesCount, icon: Inbox, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="glass-card rounded-2xl p-5 border border-zinc-800/60 flex items-center gap-4"
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-2xl font-black font-display text-white">{item.value}</span>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">{item.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Grid: Recent Inquiries & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Recent Inquiries List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-gold pl-3">
            Recent Admission Inquiries
          </h3>

          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="p-6 text-center border border-zinc-900 bg-zinc-950/20 rounded-2xl text-zinc-500 text-sm">
                No admission inquiries recorded in database.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="glass-card p-5 rounded-2xl border border-zinc-800/60 space-y-4"
                >
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-base text-white">{inq.name}</h4>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                        <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" />{inq.email}</span>
                        <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />{inq.phone}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{formatDate(inq.createdAt)}</span>
                      </div>
                    </div>
                    {/* Status Badge */}
                    <span
                      className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        inq.status === "Pending"
                          ? "bg-amber-500/10 text-amber-400"
                          : inq.status === "Reviewed"
                          ? "bg-blue-500/10 text-blue-400"
                          : "bg-emerald-500/10 text-emerald-400"
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>

                  <div className="space-y-2 bg-zinc-950/40 p-4 rounded-xl border border-zinc-900/60">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block">
                      Course Interest: <strong className="text-zinc-300 font-semibold">{inq.courseInterest}</strong>
                    </span>
                    <p className="text-zinc-400 text-xs leading-relaxed">{inq.message}</p>
                  </div>

                  {/* Actions buttons */}
                  {inq.status === "Pending" && (
                    <div className="flex gap-2 pt-2 justify-end">
                      <button
                        onClick={() => handleUpdateStatus(inq.id, "Reviewed")}
                        disabled={actionLoading === inq.id}
                        className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-blue-500/30 text-[10px] font-bold text-zinc-400 hover:text-blue-400 bg-zinc-900/40 transition-all cursor-pointer"
                      >
                        {actionLoading === inq.id ? "Processing..." : "Mark Reviewed"}
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(inq.id, "Contacted")}
                        disabled={actionLoading === inq.id}
                        className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-emerald-500/30 text-[10px] font-bold text-zinc-400 hover:text-emerald-400 bg-zinc-900/40 transition-all cursor-pointer"
                      >
                        {actionLoading === inq.id ? "Processing..." : "Mark Contacted"}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Panel (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-gold pl-3">
            Quick Actions
          </h3>

          <div className="glass-card rounded-2xl p-5 border border-zinc-800/60 space-y-4">
            <Link
              href="/admin/users"
              className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/40 hover:bg-zinc-950 border border-zinc-900 hover:border-brand-gold/25 text-zinc-300 hover:text-white transition-all group"
            >
              <div className="flex items-center gap-3">
                <UserPlus className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-xs font-semibold">Register New User</span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/admin/notices"
              className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/40 hover:bg-zinc-950 border border-zinc-900 hover:border-brand-gold/25 text-zinc-300 hover:text-white transition-all group"
            >
              <div className="flex items-center gap-3">
                <Inbox className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-xs font-semibold">Publish New Notice</span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
