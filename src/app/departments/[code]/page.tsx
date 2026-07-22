import { getDepartments, getCourses, getFaculty } from "@/lib/data-service";
import { notFound } from "next/navigation";
import { GraduationCap, Mail, Clock, BookOpen, Users, ArrowLeft, ShieldAlert } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  const depts = await getDepartments();
  return depts.map((d: any) => ({
    code: d.code,
  }));
}

export default async function DepartmentPage({ params }: PageProps) {
  const { code } = await params;
  const depts = await getDepartments();
  const dept = depts.find((d: any) => d.code.toUpperCase() === code.toUpperCase());

  if (!dept) {
    notFound();
  }

  const deptCourses = await getCourses(dept.code);
  const deptFaculty = await getFaculty(dept.code);

  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Glow overlays */}
      <div className="absolute top-0 inset-x-0 h-[450px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Back Link */}
        <div className="pt-4">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-brand-gold transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Departments
          </Link>
        </div>

        {/* Hero details */}
        <div className="space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm text-xs font-bold text-brand-gold uppercase tracking-wider">
            Department Code: {dept.code}
          </div>
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
            Department of <span className="text-gradient-gold">{dept.name}</span>
          </h1>
          <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
            {dept.description}
          </p>
        </div>

        {/* 1. COURSES OFFERED SECTION */}
        <section className="space-y-8 border-t border-zinc-900 pt-16">
          <div className="space-y-2">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">Academic Portfolio</span>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
              Degree Programs Offered
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deptCourses.map((course: any) => (
              <div
                key={course.id}
                className="glass-card rounded-2xl p-6 border border-zinc-800/60 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                      course.degreeType === "UG"
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-purple-500/10 text-purple-400"
                    }`}>
                      {course.degreeType} Program
                    </span>
                    <span className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white hover:text-brand-gold transition-colors">
                    {course.name}
                  </h3>
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider block">Eligibility Criteria</span>
                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                      {course.eligibility}
                    </p>
                  </div>
                </div>

                <div className="border-t border-zinc-900/60 pt-4 flex items-center justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-zinc-600" />
                    Intake Capacity: <strong className="text-zinc-300 font-bold">{course.intake} Seats</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. FACULTY DIRECTORY SECTION */}
        <section className="space-y-8 border-t border-zinc-900 pt-16">
          <div className="space-y-2">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">Faculty Directory</span>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
              Academic Mentors
            </h2>
            <p className="text-zinc-500 text-sm max-w-2xl">
              Meet our team of dedicated academicians, PhD researchers, and industry veterans committed to mentoring students.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {deptFaculty.map((member: any) => (
              <div
                key={member.id}
                className="glass-card rounded-2xl p-5 border border-zinc-800/60 flex flex-col items-center text-center space-y-4 group"
              >
                <div className="relative w-24 h-24 rounded-full overflow-hidden bg-zinc-900 border-2 border-brand-gold/25 group-hover:border-brand-gold transition-colors">
                  {member.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-600 font-display font-black text-2xl">
                      {member.name.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-white group-hover:text-brand-gold transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-medium">
                    {member.designation}
                  </p>
                  <p className="text-[10px] text-zinc-500 leading-normal">
                    {member.qualification}
                  </p>
                </div>

                <div className="border-t border-zinc-900 w-full pt-3 flex flex-col items-center gap-1.5 text-xs text-zinc-500">
                  <span className="text-[10px] font-semibold text-zinc-600 uppercase tracking-wider">
                    Experience: {member.experience}
                  </span>
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-brand-gold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      Email Desk
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. ADMISSION CTA BANNER */}
        <section className="rounded-3xl bg-gradient-to-r from-brand-indigo/10 to-brand-gold/5 border border-brand-gold/15 p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-display font-black text-xl md:text-2xl text-white">
              Enroll in {dept.name} Programs
            </h3>
            <p className="text-zinc-400 text-sm max-w-xl">
              Take the first step toward a prestigious technology or biotechnology career. Learn about eligibility, fee waivers, and apply today.
            </p>
          </div>
          <Link
            href="/admissions"
            className="btn-gold px-8 py-3 rounded-xl text-sm font-bold shadow-lg"
          >
            Apply Now
          </Link>
        </section>
      </div>
    </div>
  );
}
