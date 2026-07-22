import { getCollegeInfo, getCommittees } from "@/lib/data-service";
import { Landmark, Eye, Compass, ShieldAlert, Award, FileText, CheckCircle2, ChevronRight, User } from "lucide-react";
import Link from "next/link";

export default async function AboutPage() {
  const collegeInfo = await getCollegeInfo();
  const committees = await getCommittees();
  const iqacCommittee = committees.find((c: any) => c.name.includes("IQAC"));

  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Glow Effects */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-brand-gold/5 blur-[100px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Page Header */}
        <div className="text-center pt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand-gold uppercase tracking-wider">
            <Landmark className="w-3.5 h-3.5" />
            Our Institution
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            About <span className="text-gradient-gold">COCSIT Latur</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            A premier educational institution dedicated to delivering state-of-the-art computer science, management, and biotechnology education.
          </p>
        </div>

        {/* 1. HISTORY & SOCIETY SECTION */}
        <section id="history" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-zinc-900/60 pb-16">
          <div className="space-y-6">
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
              The Royal Education Society
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Founded in 1999 under the visionary leadership of Dr. M. R. Patil, the Royal Education Society established the College of Computer Science and Information Technology (COCSIT) in Latur with a noble mission: to democratize advanced computer education for the youth of the Marathwada region.
            </p>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Starting as a modest setup, COCSIT has evolved into a sprawling modern campus accommodating over 3,000 students. Our graduates are pursuing careers in leading global IT industries, contributing to technological breakthroughs, and initiating promising start-ups.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 bg-zinc-950/60 border border-zinc-800/80 px-4 py-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                Affiliated with SRTMUN, Nanded
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 bg-zinc-950/60 border border-zinc-800/80 px-4 py-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                UGC Section 2(f) & 12(B) Recognized
              </div>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800/60 shadow-2xl shadow-black/50 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
              alt="COCSIT Campus"
              className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
              <div className="text-xs text-zinc-300 font-medium">Main Administrative Block, Latur Campus</div>
            </div>
          </div>
        </section>

        {/* 2. VISION & MISSION */}
        <section id="vision" className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-zinc-900/60 pb-16">
          <div className="glass-card rounded-3xl p-8 space-y-4 border border-zinc-800/60">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Eye className="w-6 h-6 text-brand-gold" />
            </div>
            <h2 className="font-display font-extrabold text-xl text-white">Our Vision</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {collegeInfo.vision}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 space-y-4 border border-zinc-800/60">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Compass className="w-6 h-6 text-brand-sapphire" />
            </div>
            <h2 className="font-display font-extrabold text-xl text-white">Our Mission</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {collegeInfo.mission}
            </p>
          </div>
        </section>

        {/* 3. EXECUTIVE DESKS */}
        <section id="principal" className="space-y-12 border-b border-zinc-900/60 pb-16">
          <div className="text-center space-y-3">
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
              Leadership Addresses
            </h2>
            <p className="text-zinc-500 text-sm max-w-xl mx-auto">
              Messages from our administrative pillars who guide the academic excellence at COCSIT.
            </p>
          </div>

          <div className="space-y-10">
            {/* Dr. M. R. Patil */}
            <div className="glass-card rounded-3xl p-8 md:p-10 border border-zinc-800/60 flex flex-col lg:flex-row gap-8 items-start">
              <div className="shrink-0 w-32 h-32 md:w-44 md:h-44 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256"
                  alt="Dr. M. R. Patil"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">Presidential Vision</span>
                  <h3 className="font-display font-black text-xl md:text-2xl text-white">Dr. M. R. Patil</h3>
                  <p className="text-xs text-zinc-500">President, Royal Education Society, Latur</p>
                </div>
                <div className="text-zinc-400 text-sm md:text-base leading-relaxed space-y-3">
                  <p>
                    &ldquo;At the Royal Education Society, our commitment has always been toward student success and regional development. When we launched COCSIT in 1999, computer education was a luxury. We aimed to make it accessible to everyone, regardless of their socioeconomic background.&rdquo;
                  </p>
                  <p>
                    &ldquo;Today, COCSIT is recognized as a leader in technical and biotechnological learning. Our emphasis on discipline, state-of-the-art laboratory facilities, and highly qualified faculties ensures that every student gets a holistic learning experience. We welcome you to join our family and shape a dynamic career.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Dr. N. S. Zulpe */}
            <div className="glass-card rounded-3xl p-8 md:p-10 border border-zinc-800/60 flex flex-col lg:flex-row gap-8 items-start">
              <div className="shrink-0 w-32 h-32 md:w-44 md:h-44 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256"
                  alt="Dr. N. S. Zulpe"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">Administrative Message</span>
                  <h3 className="font-display font-black text-xl md:text-2xl text-white">Dr. N. S. Zulpe</h3>
                  <p className="text-xs text-zinc-500">Principal, COCSIT Latur</p>
                </div>
                <div className="text-zinc-400 text-sm md:text-base leading-relaxed space-y-3">
                  <p>
                    &ldquo;Welcome to COCSIT. In today&apos;s rapidly evolving digital economy, education must extend beyond text-books. We ensure that our students are trained on cutting-edge software paradigms, web development architectures, artificial intelligence, and biological analytics.&rdquo;
                  </p>
                  <p>
                    &ldquo;We have built six computer labs, a highly curated digital library, and biotechnology labs that enable students to participate in real-world project development. Our placement cell connects with top-tier multi-nationals to guarantee recruitment. We are proud of our NAAC B+ grading which motivates us to deliver even better academic standards.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. GOVERNING BODY / IQAC BOARD */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1 space-y-4">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Governing Body</span>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
              Institutional Committee
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              COCSIT&apos;s administration is mentored by distinguished academicians, industrialists, and societal representatives who guide policies and audit academic performance.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-gold hover:text-white transition-colors"
              >
                Contact Administrative Office
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 glass-card rounded-3xl p-8 border border-zinc-800/60 space-y-6">
            <h3 className="font-display font-bold text-lg text-white border-b border-zinc-900 pb-3 flex items-center gap-2">
              <User className="w-5 h-5 text-brand-gold" />
              Executive Governing Committee Members
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { name: "Dr. M. R. Patil", role: "Chairman / President RES" },
                { name: "Mrs. Shrutika Patil", role: "Secretary, Royal Education Society" },
                { name: "Dr. N. S. Zulpe", role: "Member Secretary / Principal" },
                { name: "Mr. S. V. Deshmukh", role: "Academic Representative (HOD)" },
                { name: "Mr. K. I. Patil", role: "Faculty Representative (HOD)" },
                { name: "University Nominee", role: "SRTMUN Representative" },
              ].map((member, i) => (
                <div key={i} className="flex flex-col space-y-1 bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-2xl">
                  <span className="font-display font-semibold text-sm text-white">{member.name}</span>
                  <span className="text-xs text-zinc-500">{member.role}</span>
                </div>
              ))}
            </div>
            {iqacCommittee && (
              <div className="pt-4 border-t border-zinc-900 space-y-2">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Quality Cell Composition</span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  The IQAC cell consists of coordinators and heads: <span className="font-semibold text-zinc-300">{(iqacCommittee.members as string[]).join(", ")}</span>.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
