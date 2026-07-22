import Link from "next/link";
import { MapPin, Phone, Mail, GraduationCap, Globe, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: About College */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-gold flex items-center justify-center font-display font-bold text-base text-brand-obsidian">
                C
              </div>
              <span className="font-display font-bold text-lg text-white tracking-wide">
                COCSIT Latur
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              College of Computer Science and Information Technology, Latur. Re-accredited by NAAC with a B+ Grade and affiliated with SRTMUN, Nanded. Empowering students in IT, biotechnology, and management since 1999.
            </p>
            <div className="flex gap-4 items-center pt-2">
              {/* Accreditations badges */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-brand-gold font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                NAAC B+
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-300 font-semibold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5" />
                SRTMUN
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider border-l-2 border-brand-gold pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "About History", href: "/about#history" },
                { name: "Academic Courses", href: "/courses" },
                { name: "Admissions Process", href: "/admissions" },
                { name: "Campus Facilities", href: "/facilities" },
                { name: "Training & Placement", href: "/placement" },
                { name: "IQAC Committee", href: "/iqac-naac" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-brand-gold transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Important External Links */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider border-l-2 border-brand-gold pl-3">
              Official Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "SRTMUN Nanded Portal", href: "https://www.srtmun.ac.in/" },
                { name: "NAAC Bangalore", href: "http://www.naac.gov.in/" },
                { name: "UGC India", href: "https://www.ugc.ac.in/" },
                { name: "MahaDBT Scholarship", href: "https://mahadbt.maharashtra.gov.in/" },
                { name: "DTE Maharashtra", href: "https://www.dtemaharashtra.gov.in/" },
                { name: "Admission Enquiry", href: "/admissions" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-brand-gold transition-colors duration-150 flex items-center gap-1.5"
                  >
                    <Globe className="w-3.5 h-3.5 text-zinc-600" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider border-l-2 border-brand-gold pl-3">
              Reach Us
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-zinc-400 leading-normal">
                  COCSIT Campus, Ambajogai Road, Latur - 413531, Maharashtra, India.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span className="text-zinc-400">
                  02382-229191 / 227779
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a
                  href="mailto:cocsit365@rediffmail.com"
                  className="text-zinc-400 hover:text-white transition-colors duration-150"
                >
                  cocsit365@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Lower Footer */}
        <div className="border-t border-zinc-900/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="text-xs text-zinc-500 space-y-1">
            <p>© {new Date().getFullYear()} COCSIT Latur. All Rights Reserved.</p>
            <p>Managed by Royal Education Society, Latur.</p>
          </div>
          <div className="flex gap-5 text-xs text-zinc-500">
            <Link href="/about" className="hover:text-brand-gold transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-brand-gold transition-colors">
              Terms of Use
            </Link>
            <span>•</span>
            <Link href="/iqac-naac" className="hover:text-brand-gold transition-colors">
              Disclosures
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
