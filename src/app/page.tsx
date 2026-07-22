import Link from "next/link";
import { getCollegeInfo, getNotices, getNewsEvents } from "@/lib/data-service";
import DashboardTabs from "@/components/DashboardTabs";
import { GraduationCap, Award, Shield, Users, Landmark, Library, BookOpen, Sparkles, Building, ArrowRight, Zap, CheckCircle2 } from "lucide-react";

export default async function HomePage() {
  const collegeInfo = await collegeInfoPromise();
  const notices = await noticesPromise();
  const newsEvents = await newsEventsPromise();

  // Helper local promises to prevent full block and query concurrently
  async function collegeInfoPromise() {
    return getCollegeInfo();
  }
  async function noticesPromise() {
    return getNotices();
  }
  async function newsEventsPromise() {
    return getNewsEvents();
  }

  const urgentNotices = notices.filter((n: any) => n.isUrgent);

  return (
    <div className="relative bg-brand-obsidian min-h-screen overflow-hidden">
      {/* Background radial overlays */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-indigo/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-brand-gold/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-60 -z-20 pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
        {/* Accreditation mini tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm text-xs font-semibold tracking-wide text-brand-gold mb-6 animate-fade-in">
          <Award className="w-4 h-4 text-brand-gold animate-pulse" />
          <span>NAAC Re-accredited B+ Grade College</span>
        </div>

        {/* Hero Headlines */}
        <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight max-w-5xl leading-tight">
          Pioneering IT, Science & <br />
          <span className="text-gradient-gold">Leadership Excellence</span>
        </h1>
        <p className="mt-6 text-zinc-400 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed">
          {collegeInfo.tagline}. Affiliated with SRTMUN, Nanded and managed by the prestigious Royal Education Society, Latur. Building industry-ready leaders since 1999.
        </p>

        {/* Action buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md">
          <Link
            href="/courses"
            className="btn-gold px-8 py-3.5 rounded-xl text-base w-full sm:w-auto text-center"
          >
            Explore Programs
          </Link>
          <Link
            href="/admissions"
            className="px-8 py-3.5 rounded-xl text-base w-full sm:w-auto text-center border border-zinc-800 hover:border-brand-gold/40 text-zinc-300 hover:text-white bg-zinc-900/40 hover:bg-zinc-900 backdrop-blur transition-all duration-200"
          >
            Admission Enquiry
          </Link>
        </div>

        {/* Scrolling notices ticker */}
        {urgentNotices.length > 0 && (
          <div className="mt-16 w-full max-w-4xl rounded-xl bg-amber-500/[0.03] border border-amber-500/20 backdrop-blur-sm px-4 py-3.5 flex items-center gap-3 overflow-hidden text-left">
            <span className="shrink-0 flex items-center gap-1.5 text-xs font-bold text-amber-500 uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-lg">
              <Zap className="w-3.5 h-3.5 animate-bounce" />
              Notice
            </span>
            <div className="marquee-container flex-1 text-sm font-medium text-zinc-300">
              <div className="marquee-content whitespace-nowrap">
                {urgentNotices.map((n: any, idx: number) => (
                  <span key={n.id} className="mr-24 inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                    {n.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 2. STATS DASHBOARD */}
      <section className="py-12 border-t border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Years of Legacy", value: "25+", icon: Landmark },
              { label: "Enrolled Students", value: "3,000+", icon: Users },
              { label: "Qualified Faculty", value: "80+", icon: GraduationCap },
              { label: "Placement Success", value: "85%+", icon: Award },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="text-center space-y-2 group">
                  <div className="mx-auto w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-brand-gold/40 transition-colors">
                    <Icon className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PRESIDENT & PRINCIPAL MESSAGES */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight">
            Institutional Leadership
          </h2>
          <p className="text-zinc-500 text-sm max-w-2xl mx-auto">
            Inspiring administrative vision steering COCSIT Latur to be the finest knowledge hub in the region.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Card 1: President RES */}
          <div className="glass-card rounded-3xl p-8 flex flex-col md:flex-row gap-6 items-start border border-zinc-800/60">
            <div className="shrink-0 relative w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-zinc-900 border-2 border-brand-gold/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256"
                alt="Dr. M. R. Patil"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">RES President Message</span>
                <h3 className="font-display font-bold text-xl text-white">Dr. M. R. Patil</h3>
                <p className="text-xs text-zinc-500">President, Royal Education Society, Latur</p>
              </div>
              <blockquote className="text-zinc-400 text-sm italic leading-relaxed">
                &ldquo;We founded COCSIT with the aspiration to render top-quality computer and technological education to the rural youth of Marathwada. Today, seeing our alumni working in global MNCs and pioneering businesses validates our dream. We continue to invest in elite infrastructure and research.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* Card 2: Principal */}
          <div className="glass-card rounded-3xl p-8 flex flex-col md:flex-row gap-6 items-start border border-zinc-800/60">
            <div className="shrink-0 relative w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-zinc-900 border-2 border-brand-gold/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256"
                alt="Dr. N. S. Zulpe"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">From the Principal&apos;s Desk</span>
                <h3 className="font-display font-bold text-xl text-white">Dr. N. S. Zulpe</h3>
                <p className="text-xs text-zinc-500">Principal, COCSIT Latur</p>
              </div>
              <blockquote className="text-zinc-400 text-sm italic leading-relaxed">
                &ldquo;COCSIT provides a comprehensive learning atmosphere. Beyond syllabus constraints, we emphasize hands-on programming labs, research paper projects, and skill validation certifications. We welcome you to experience an academic journey that shapes careers.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEPARTMENTS SECTION */}
      <section className="py-20 bg-zinc-950/20 border-t border-zinc-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">Academic Horizons</span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight">
                Our Departments
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold hover:text-white transition-colors group"
            >
              Explore Course Syllabus
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                code: "CS",
                title: "Computer Science",
                desc: "Focuses on software engineering, data structures, cloud architectures, and machine learning models.",
                link: "/departments/CS",
              },
              {
                code: "CA",
                title: "Computer Applications",
                desc: "Applied computing courses specializing in BCA, network tech, system admin, and web architectures.",
                link: "/departments/CA",
              },
              {
                code: "MGMT",
                title: "Management Sciences",
                desc: "BBA and MBA programs cultivating leadership, marketing, operational skills, and entrepreneurship.",
                link: "/departments/MGMT",
              },
              {
                code: "BIOTECH",
                title: "Biotechnology & Sciences",
                desc: "Explores bioscience frontiers, molecular biology, microbiology, and biochemical engineering.",
                link: "/departments/BIOTECH",
              },
            ].map((dept, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 border border-zinc-800/60 flex flex-col justify-between h-72"
              >
                <div className="space-y-4">
                  <div className="text-2xl font-black text-brand-gold/20 font-display">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">
                    {dept.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed line-clamp-4">
                    {dept.desc}
                  </p>
                </div>
                <Link
                  href={dept.link}
                  className="inline-flex items-center gap-1 text-xs font-bold text-zinc-300 hover:text-brand-gold transition-colors pt-4 group"
                >
                  View Profiles & Courses
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DYNAMIC BULLETIN & NEWS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900/60">
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">Active Bulletins</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight">
            Updates & Campus Chronicles
          </h2>
          <p className="text-zinc-500 text-sm max-w-xl mx-auto">
            Stay updated with academic bulletins, examination timetables, admissions announcements, and college event highlights.
          </p>
        </div>

        <DashboardTabs
          initialNotices={JSON.parse(JSON.stringify(notices))}
          initialNews={JSON.parse(JSON.stringify(newsEvents))}
        />
      </section>

      {/* 6. RECRUITERS PRE-FOOTER */}
      <section className="py-16 bg-zinc-950/40 border-t border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Corporate Affiliations & Placements</span>
          <h3 className="font-display font-bold text-lg text-zinc-300">
            Our Graduates are Trusted by Leading Global Corporations
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-45 grayscale hover:opacity-75 hover:grayscale-0 transition-all duration-300">
            {["Wipro", "TCS", "Infosys", "Cognizant", "L&T Infotech", "Capgemini"].map((comp, idx) => (
              <div key={idx} className="font-display font-black text-2xl text-zinc-500 tracking-wider">
                {comp}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
