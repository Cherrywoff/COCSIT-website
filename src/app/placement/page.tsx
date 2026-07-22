import { GraduationCap, Briefcase, Award, TrendingUp, Users, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PlacementPage() {
  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Glow overlays */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center pt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand-gold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            Careers & Placements
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Training & <span className="text-gradient-gold">Placement Cell</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            COCSIT’s dedicated TPC bridges the gap between academic education and industry requirements, fostering professional skill sets to build highly successful software and biotechnology careers.
          </p>
        </div>

        {/* placements stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { label: "Highest Package", val: "8.5 LPA", icon: TrendingUp },
            { label: "Average Package", val: "3.6 LPA", icon: Award },
            { label: "MNC Recruited Candidates", val: "142+", icon: Users },
            { label: "Active MNC Partners", val: "35+", icon: Briefcase },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 border border-zinc-800/60 text-center space-y-3"
              >
                <div className="mx-auto w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-brand-gold" />
                </div>
                <div className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  {stat.val}
                </div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* 2 columns details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-5xl mx-auto">
          {/* Text block (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-black text-2xl md:text-3xl text-white">
              Structured Skill Development & Pre-Placement Training
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              We understand that technical proficiency must be paired with soft skills to capture job offers in the modern tech ecosystem. The Training & Placement Cell hosts systematic training semesters:
            </p>

            <div className="space-y-4">
              {[
                { title: "Aptitude & Problem Solving", desc: "Rigorous practice tests covering arithmetic logic, reasoning, and quantitative problem-solving strategies." },
                { title: "Programming Bootcamps", desc: "Intense coding workshops specializing in Java, Python, Web Frameworks, SQL databases, and data structures." },
                { title: "Communications & Mock Interviews", desc: "Personality development sessions, group discussions, and mock technical & HR interviews conducted by industry managers." }
              ].map((point, idx) => (
                <div key={idx} className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <h4 className="font-display font-bold text-sm text-white">{point.title}</h4>
                    <p className="text-zinc-400 text-xs leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recruiter graphics (5 cols) */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-8 border border-zinc-800/60 space-y-6">
            <h3 className="font-display font-bold text-base text-white border-b border-zinc-900 pb-3">
              Top Corporate Recruiters
            </h3>
            <p className="text-xs text-zinc-500 leading-normal">
              COCSIT coordinates on-campus and pool recruitment drives with leading multinational IT consulting firms.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Wipro", "TCS", "Infosys", "Cognizant", "L&T Infotech", "Capgemini"].map((comp, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950/60 border border-zinc-900 py-3 text-center rounded-xl font-display font-bold text-xs text-zinc-400"
                >
                  {comp}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Student Testimonials */}
        <section className="space-y-8 max-w-5xl mx-auto border-t border-zinc-900 pt-16">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest font-display">Success Chronicles</span>
            <h2 className="font-display font-black text-2xl md:text-3xl text-white">
              What Our Placed Students Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Rohan Mane",
                placed: "Wipro Technologies",
                course: "B.Sc. Computer Science",
                quote: "The pre-placement coding bootcamps at COCSIT gave me the confidence to clear the technical round of Wipro's recruitment. I am highly grateful to the faculty members and TPC coordinators."
              },
              {
                name: "Pooja Patil",
                placed: "Tata Consultancy Services (TCS)",
                course: "BCA (Bachelor of Computer Applications)",
                quote: "Studying BCA at COCSIT was an amazing experience. TPC's aptitude drills and mock interview sessions helped me pass the National Qualifier Test (NQT) easily."
              },
              {
                name: "Amit Kamble",
                placed: "Cognizant",
                course: "M.Sc. Computer Science",
                quote: "COCSIT's advanced computer labs enabled me to work on real-world projects. TPC provided continuous career guidance and placement opportunities."
              }
            ].map((testi, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 border border-zinc-800/60 flex flex-col justify-between space-y-4">
                <blockquote className="text-zinc-400 text-xs italic leading-relaxed">
                  &ldquo;{testi.quote}&rdquo;
                </blockquote>
                <div className="border-t border-zinc-900 pt-3 flex flex-col">
                  <span className="font-display font-bold text-sm text-white">{testi.name}</span>
                  <span className="text-[10px] text-brand-gold font-semibold uppercase">{testi.placed}</span>
                  <span className="text-[9px] text-zinc-500 font-medium">{testi.course}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
