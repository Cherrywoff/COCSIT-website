import { getDepartments, getCourses } from "@/lib/data-service";
import { Landmark, ArrowRight, Library, Monitor, Briefcase, Award } from "lucide-react";
import Link from "next/link";

export default async function DepartmentsPage() {
  const depts = await getDepartments();
  const allCourses = await getCourses();

  // Get icons dynamically
  const getDeptIcon = (code: string) => {
    switch (code) {
      case "CS": return Monitor;
      case "CA": return Library;
      case "MGMT": return Briefcase;
      default: return Award;
    }
  };

  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Background radial overlays */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center pt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand-gold uppercase tracking-wider">
            <Landmark className="w-3.5 h-3.5" />
            Academic Schools
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Our <span className="text-gradient-gold">Departments</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            COCSIT hosts four specialized departments providing focused undergraduate and postgraduate curriculums in computer systems, administration, business science, and biotechnology.
          </p>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {depts.map((dept: any) => {
            const Icon = getDeptIcon(dept.code);
            const deptCourses = allCourses.filter((c: any) => c.departmentId === dept.id || c.department?.code === dept.code);
            
            return (
              <div
                key={dept.id}
                className="glass-card rounded-3xl p-8 border border-zinc-800/60 flex flex-col justify-between space-y-6 h-[340px]"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-900 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-brand-gold" />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest bg-zinc-950 border border-zinc-900 px-3 py-1 rounded-full">
                      School of {dept.code}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl md:text-2xl text-white">
                    Department of {dept.name}
                  </h2>
                  <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                    {dept.description}
                  </p>
                </div>

                <div className="border-t border-zinc-900 pt-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-500">
                    Offers <span className="text-brand-gold font-bold">{deptCourses.length}</span> Academic Programs
                  </span>
                  <Link
                    href={`/departments/${dept.code}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-brand-gold transition-colors group"
                  >
                    View Faculty & Courses
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
