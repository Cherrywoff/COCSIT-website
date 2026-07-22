import { getFacilities } from "@/lib/data-service";
import { Monitor, Home, BookOpen, FlaskConical, Landmark, Check } from "lucide-react";

export default async function FacilitiesPage() {
  const facilityList = await getFacilities();

  // Helper to map icon names to Lucide icons
  const getIcon = (iconName: string | null) => {
    switch (iconName) {
      case "Monitor": return Monitor;
      case "Home": return Home;
      case "BookOpen": return BookOpen;
      default: return FlaskConical;
    }
  };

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
            Infrastructure
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Campus <span className="text-gradient-gold">Facilities</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            COCSIT is equipped with industry-aligned learning spaces, research labs, study resources, and boarding facilities to facilitate holistic academic development.
          </p>
        </div>

        {/* Alternate Showcase list */}
        <div className="space-y-16 max-w-5xl mx-auto">
          {facilityList.map((facility: any, idx: number) => {
            const Icon = getIcon(facility.icon);
            const isEven = idx % 2 === 0;

            return (
              <div
                key={facility.id}
                className={`flex flex-col lg:flex-row gap-10 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image block */}
                <div className="w-full lg:w-1/2 aspect-video rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800/80 shadow-xl group shrink-0">
                  {facility.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={facility.imageUrl}
                      alt={facility.name}
                      className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-700 font-display">
                      Image unavailable
                    </div>
                  )}
                </div>

                {/* Details block */}
                <div className="w-full lg:w-1/2 space-y-5">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-gold/10 border border-brand-gold/20">
                    <Icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-white">
                    {facility.name}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {facility.description}
                  </p>
                  
                  {/* Highlight bullets */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-zinc-300">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-gold" />
                      Modern equipment
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-gold" />
                      Broadband network
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-gold" />
                      Student support
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-gold" />
                      Academic guidance
                    </li>
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
