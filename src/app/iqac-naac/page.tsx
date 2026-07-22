import { getCommittees, getDownloads } from "@/lib/data-service";
import { Award, ShieldAlert, FileText, CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function IqacNaacPage() {
  const committees = await getCommittees();
  const iqacCommittee = committees.find((c: any) => c.name.includes("IQAC") || c.id === "com-iqac");
  
  const allDownloads = await getDownloads();
  const iqacDownloads = allDownloads.filter((d: any) => d.category === "IQAC" || d.category === "NAAC");

  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Glow overlays */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center pt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand-gold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            Quality Assurance
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            IQAC & <span className="text-gradient-gold">NAAC Accreditation</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Internal Quality Assurance Cell (IQAC) at COCSIT Latur works continuously to sustain and enhance educational standards, auditing course delivery, infrastructures, and research output.
          </p>
        </div>

        {/* NAAC Grade Showcase & Core objectives (2 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-5xl mx-auto">
          {/* Badge block (5 cols) */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-8 border border-zinc-800/60 text-center space-y-6 bg-gradient-to-br from-brand-card/90 to-brand-gold/[0.01]">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">National Assessment Board</span>
            <div className="w-24 h-24 rounded-full bg-zinc-950 border border-zinc-900 flex items-center justify-center mx-auto text-3xl font-black text-brand-gold font-display shadow-lg shadow-brand-gold/5">
              B+
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-lg text-white">NAAC Re-accredited</h3>
              <p className="text-xs text-zinc-400">SRTMUN Affiliated College Cycle-2 Accreditation</p>
            </div>
            <div className="pt-2 border-t border-zinc-900 flex justify-center">
              <Link
                href="/downloads"
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold hover:underline"
              >
                Download NAAC Certificate
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Text block (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-black text-2xl md:text-3xl text-white">
              Internal Quality Assurance Cell (IQAC)
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Established in alignment with NAAC guidelines, COCSIT&apos;s IQAC represents a steering body that formulates institutional policies, schedules academic audits, tracks student feedback, and ensures continuous quality scaling across all departments.
            </p>
            
            <div className="space-y-4 text-xs text-zinc-300">
              <div className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <p className="leading-relaxed"><strong>Academic Auditing:</strong> Reviewing semester-wise syllabus completions, practical laboratory portfolios, and project evaluations.</p>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <p className="leading-relaxed"><strong>Faculty Development:</strong> Incentivizing teachers to participate in international conferences, seminars, and publish research papers in indexed journals.</p>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <p className="leading-relaxed"><strong>Feedback Mechanism:</strong> Standardizing student feedback reports on teachers and curriculum structures to improve pedagogic methodologies.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Committee & Reports Section (2 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-5xl mx-auto border-t border-zinc-900/60 pt-16">
          {/* IQAC Committee (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-brand-gold" />
              IQAC Committee Composition
            </h3>
            {iqacCommittee ? (
              <div className="glass-card rounded-2xl p-6 border border-zinc-800/60 space-y-4">
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {iqacCommittee.description}
                </p>
                <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-xl space-y-2">
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider block">Committee Chairman/Head</span>
                  <span className="text-sm font-semibold text-white block">{iqacCommittee.head}</span>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Cell Members</span>
                  <div className="grid grid-cols-2 gap-3 text-xs text-zinc-300">
                    {(iqacCommittee.members as string[]).map((member, i) => (
                      <div key={i} className="flex items-center gap-1.5 py-1 px-2.5 rounded bg-zinc-950 border border-zinc-900">
                        <span className="w-1 h-1 rounded-full bg-brand-gold" />
                        {member}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-zinc-500 text-sm">Committee details temporarily unconfigured.</p>
            )}
          </div>

          {/* AQAR Reports (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-gold" />
              AQAR & SSR Reports
            </h3>
            <div className="space-y-3">
              {iqacDownloads.map((doc: any) => (
                <a
                  key={doc.id}
                  href={doc.fileUrl}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-zinc-800/60 bg-zinc-950/20 hover:border-brand-gold/30 hover:bg-zinc-950 transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-brand-gold" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-display font-semibold text-sm text-zinc-200 hover:text-white transition-colors">{doc.title}</h4>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{doc.category} Document</span>
                  </div>
                </a>
              ))}
              {iqacDownloads.length === 0 && (
                <p className="text-zinc-600 text-xs italic">No quality assurance files uploaded yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
