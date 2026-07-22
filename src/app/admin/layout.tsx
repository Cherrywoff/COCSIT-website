"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { 
  LayoutDashboard, Users, Building2, GraduationCap, BellRing, LogOut, Loader2, ShieldAlert,
  BookOpen, Grid, Calendar, Award, FileText, Image, Download, Home, Settings, 
  BarChart3, User, Clock, CheckSquare, FileEdit, FolderOpen, CreditCard, FileSpreadsheet
} from "lucide-react";
import Link from "next/link";

interface SidebarLinkProps {
  href: string;
  icon: any;
  label: string;
  active: boolean;
}

function SidebarLink({ href, icon: Icon, label, active }: SidebarLinkProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
        active
          ? "bg-brand-gold text-brand-obsidian font-bold shadow-md shadow-brand-gold/15"
          : "text-zinc-400 hover:text-white hover:bg-zinc-900/60"
      }`}
    >
      <Icon className="w-5 h-5 shrink-0" />
      <span>{label}</span>
    </Link>
  );
}

// Navigation links mapping based on user role
function getNavLinks(role: string) {
  switch (role) {
    case "ADMIN":
      return [
        { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
        { href: "/admin/users", icon: Users, label: "User Manager" },
        { href: "/admin/departments", icon: Building2, label: "Departments" },
        { href: "/admin/courses", icon: GraduationCap, label: "Courses" },
        { href: "/admin/subjects", icon: BookOpen, label: "Subjects" },
        { href: "/admin/divisions", icon: Grid, label: "Divisions" },
        { href: "/admin/academic-years", icon: Calendar, label: "Academic Years" },
        { href: "/admin/faculty", icon: Award, label: "Faculty" },
        { href: "/admin/students", icon: Users, label: "Students" },
        { href: "/admin/notices", icon: BellRing, label: "Notices" },
        { href: "/admin/news", icon: FileText, label: "News" },
        { href: "/admin/gallery", icon: Image, label: "Gallery" },
        { href: "/admin/downloads", icon: Download, label: "Downloads" },
        { href: "/admin/homepage", icon: Home, label: "Homepage" },
        { href: "/admin/settings", icon: Settings, label: "Website Settings" },
        { href: "/admin/reports", icon: BarChart3, label: "Reports" },
        { href: "/admin/profile", icon: User, label: "Profile" },
      ];
    case "PRINCIPAL":
      return [
        { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
        { href: "/admin/students", icon: Users, label: "Students" },
        { href: "/admin/faculty", icon: Award, label: "Teachers" },
        { href: "/admin/departments", icon: Building2, label: "Departments" },
        { href: "/admin/attendance-reports", icon: BarChart3, label: "Attendance Reports" },
        { href: "/admin/marks-reports", icon: FileSpreadsheet, label: "Marks Reports" },
        { href: "/admin/fee-reports", icon: CreditCard, label: "Fee Reports" },
        { href: "/admin/notices", icon: BellRing, label: "Notices" },
        { href: "/admin/profile", icon: User, label: "Profile" },
      ];
    case "HOD":
      return [
        { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
        { href: "/admin/faculty", icon: Award, label: "Teachers" },
        { href: "/admin/students", icon: Users, label: "Students" },
        { href: "/admin/subjects", icon: BookOpen, label: "Subjects" },
        { href: "/admin/timetable", icon: Clock, label: "Timetable" },
        { href: "/admin/attendance", icon: CheckSquare, label: "Attendance" },
        { href: "/admin/results", icon: Award, label: "Results" },
        { href: "/admin/reports", icon: BarChart3, label: "Department Reports" },
        { href: "/admin/profile", icon: User, label: "Profile" },
      ];
    case "TEACHER":
      return [
        { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
        { href: "/admin/my-classes", icon: BookOpen, label: "My Classes" },
        { href: "/admin/attendance", icon: CheckSquare, label: "Attendance" },
        { href: "/admin/results", icon: Award, label: "Marks" },
        { href: "/admin/assignments", icon: FileEdit, label: "Assignments" },
        { href: "/admin/study-material", icon: FolderOpen, label: "Study Material" },
        { href: "/admin/timetable", icon: Clock, label: "Timetable" },
        { href: "/admin/profile", icon: User, label: "Profile" },
      ];
    case "STUDENT":
      return [
        { href: "/admin/attendance", icon: CheckSquare, label: "Attendance" },
        { href: "/admin/results", icon: Award, label: "Marks" },
        { href: "/admin/assignments", icon: FileEdit, label: "Assignments" },
        { href: "/admin/study-material", icon: FolderOpen, label: "Study Material" },
        { href: "/admin/timetable", icon: Clock, label: "Timetable" },
        { href: "/admin/fees", icon: CreditCard, label: "Fees" },
        { href: "/admin/notices", icon: BellRing, label: "Notices" },
        { href: "/admin/profile", icon: User, label: "Profile" },
      ];
    default:
      return [];
  }
}

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [adminName, setAdminName] = useState("System Admin");
  const [adminRole, setAdminRole] = useState("STUDENT");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem("cocsit_admin_user");
        if (!storedUser) {
          router.push("/login");
          return;
        }

        const user = JSON.parse(storedUser);
        const validRoles = ["ADMIN", "PRINCIPAL", "HOD", "TEACHER", "STUDENT"];
        
        if (!validRoles.includes(user.role)) {
          localStorage.removeItem("cocsit_admin_user");
          router.push("/login");
        } else {
          setAdminName(user.name);
          setAdminRole(user.role);
          setAuthorized(true);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleSignOut = () => {
    localStorage.removeItem("cocsit_admin_user");
    router.push("/login");
    router.refresh();
  };

  const getPortalTitle = (role: string) => {
    switch (role) {
      case "ADMIN": return "CMS Admin";
      case "PRINCIPAL": return "Principal Portal";
      case "HOD": return "HOD Portal";
      case "TEACHER": return "Teacher Portal";
      case "STUDENT": return "Student Portal";
      default: return "COCSIT Portal";
    }
  };

  const getPortalRoleLabel = (role: string) => {
    switch (role) {
      case "ADMIN": return "System Administrator";
      case "PRINCIPAL": return "Principal";
      case "HOD": return "Head of Department";
      case "TEACHER": return "Faculty Member";
      case "STUDENT": return "Student";
      default: return "User";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-obsidian flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-brand-gold animate-spin" />
        <span className="text-sm font-semibold text-zinc-500">Securing environment...</span>
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-brand-obsidian text-zinc-100 flex flex-col md:flex-row">
      {/* 1. LEFT SIDEBAR PANEL */}
      <aside className="w-full md:w-64 bg-zinc-950 border-r border-zinc-900/60 p-5 flex flex-col justify-between shrink-0 md:h-screen md:sticky md:top-0">
        <div className="flex flex-col flex-1 min-h-0 space-y-6">
          {/* Logo brand */}
          <div className="flex items-center gap-3 px-2 shrink-0">
            <div className="w-8 h-8 rounded-xl bg-brand-gold flex items-center justify-center font-display font-bold text-base text-brand-obsidian">
              {adminRole[0]}
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm text-white tracking-wide truncate max-w-[150px]">
                {getPortalTitle(adminRole)}
              </span>
              <span className="text-[9px] text-brand-gold font-sans tracking-widest uppercase font-semibold">
                {adminRole === "ADMIN" ? "Control Panel" : "Terminal Workspace"}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 flex flex-col flex-1 overflow-y-auto pr-1 select-none scrollbar-thin">
            {getNavLinks(adminRole).map((link) => (
              <SidebarLink
                key={link.label}
                href={link.href}
                icon={link.icon}
                label={link.label}
                active={pathname === link.href}
              />
            ))}
          </nav>
        </div>

        {/* Footer controls */}
        <div className="pt-6 border-t border-zinc-900/80 space-y-4 shrink-0">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-display font-bold text-xs text-zinc-500">
              {adminName[0]}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-white truncate">{adminName}</span>
              <span className="text-[9px] text-zinc-500">{getPortalRoleLabel(adminRole)}</span>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:text-white hover:bg-rose-500/10 border border-transparent hover:border-rose-500/10 transition-all cursor-pointer"
          >
            <LogOut className="w-4.5 h-4.5 shrink-0" />
            Sign Out Session
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT VIEW */}
      <main className="flex-grow p-6 md:p-8 overflow-y-auto min-h-screen pt-24 md:pt-8 relative z-0">
        <div className="max-w-6xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
