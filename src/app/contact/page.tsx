import ContactForm from "@/components/ContactForm";
import { Landmark, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Glow overlays */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center pt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand-gold uppercase tracking-wider">
            <Landmark className="w-3.5 h-3.5" />
            Reach COCSIT Latur
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Contact <span className="text-gradient-gold">Our Campus</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Have questions about registrations, degree syllabi, placements, or hosteling? Reach out to our campus desk or visit us directly in Latur.
          </p>
        </div>

        {/* 2 columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          {/* Info & Map block (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Quick contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-zinc-950/40 border border-zinc-900 flex gap-4">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-white">Campus Location</h4>
                  <p className="text-zinc-400 text-xs leading-normal">
                    Ambajogai Road, Latur - 413531, Maharashtra, India.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-950/40 border border-zinc-900 flex gap-4">
                <Clock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-white">Office Timings</h4>
                  <p className="text-zinc-400 text-xs leading-normal">
                    Mon - Sat: 9:30 AM to 5:30 PM.<br />
                    Closed on Sundays.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-950/40 border border-zinc-900 flex gap-4">
                <Phone className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-white">Administrative Desk</h4>
                  <p className="text-zinc-400 text-xs leading-normal">
                    02382-229191<br />
                    02382-227779
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-950/40 border border-zinc-900 flex gap-4">
                <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-white">Admissions Desk</h4>
                  <a
                    href="mailto:cocsit365@rediffmail.com"
                    className="text-zinc-400 hover:text-brand-gold text-xs leading-normal transition-colors"
                  >
                    cocsit365@rediffmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Premium styled map embed */}
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900/60 shadow-xl shadow-black/40">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.4975549072935!2d76.54911767597143!3d18.415177872517855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf83bfd3ffffff%3A0xc3ab012f026a7967!2sCOCSIT%20College%20Campus%20Latur!5e0!3m2!1sen!2sin!4v1716298543419!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) opacity(0.85) contrast(1.1)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form block (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
