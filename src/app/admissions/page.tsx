import { getCourses } from "@/lib/data-service";
import InquiryForm from "@/components/InquiryForm";
import { Landmark, CheckSquare, ClipboardList, Info, FileSpreadsheet } from "lucide-react";

export default async function AdmissionsPage() {
  const courses = await getCourses();

  // Pick unique courses for selection list
  const selectionCourses = courses.map((c: any) => ({
    id: c.id,
    name: c.name,
    code: c.code,
  }));

  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Background glow effects */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-45 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center pt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand-gold uppercase tracking-wider">
            <ClipboardList className="w-3.5 h-3.5" />
            Join COCSIT Latur
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Admissions <span className="text-gradient-gold">2026-27</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Discover our structured admission protocol, eligibility requirements, mandatory documents checklist, and submit your registration details online.
          </p>
        </div>

        {/* Core Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Column 1: Admission Procedure (7 cols) */}
          <div className="lg:col-span-7 space-y-10">
            {/* Step-by-Step Procedure */}
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-white flex items-center gap-2">
                <Info className="w-5 h-5 text-brand-gold" />
                Admission Procedure
              </h2>

              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "Submit Admission Enquiry",
                    desc: "Fill and submit the online enquiry form. Our academic counselors will verify your details, explain eligibility thresholds, and advise you on course selections.",
                  },
                  {
                    step: "02",
                    title: "Document Submission & Verification",
                    desc: "Visit the college admission desk with original documents (10th/12th marksheets, leaving certificate, etc.). Faculty coordinators will verify academic credentials.",
                  },
                  {
                    step: "03",
                    title: "Merit List Placement",
                    desc: "Based on university guidelines and qualification cut-offs, selected candidates will be notified of their merit placements via SMS and on the college notice board.",
                  },
                  {
                    step: "04",
                    title: "Fee Payment & Enrollment Confirmation",
                    desc: "Secure your seat by paying the admission fees at the accounts desk or through online payment channels. Complete SRTMUN eligibility registration to finalize enrollment.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-5 rounded-2xl bg-zinc-950/40 border border-zinc-900">
                    <span className="font-display font-black text-xl text-brand-gold/30 shrink-0">
                      {item.step}
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-sm text-white">{item.title}</h4>
                      <p className="text-zinc-400 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents Checklist */}
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-white flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-brand-gold" />
                Required Documents Checklist
              </h2>
              <div className="glass-card rounded-3xl p-6 border border-zinc-800/60">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-300">
                  {[
                    "10th Standard Passing Certificate & Marksheet",
                    "12th Standard Passing Certificate & Marksheet",
                    "School / College Leaving Certificate (TC)",
                    "Caste Certificate & Validity Certificate (if applicable)",
                    "Non-Creamy Layer Certificate (OBC/SBC/VJNT)",
                    "Income Certificate (for Scholarship claiming)",
                    "Aadhaar Card (UID) copy",
                    "Recent passport-sized photographs (3 copies)",
                  ].map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckSquare className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 2: Inquiry Form (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <InquiryForm courses={selectionCourses} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
