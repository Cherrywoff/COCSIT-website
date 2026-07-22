import { getGalleryImages } from "@/lib/data-service";
import GalleryView from "@/components/GalleryView";
import { Image } from "lucide-react";

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div className="relative bg-brand-obsidian min-h-screen py-12">
      {/* Background radial overlays */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-radial-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center pt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand-gold uppercase tracking-wider">
            <Image className="w-3.5 h-3.5" />
            Media Portal
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Campus <span className="text-gradient-gold">Gallery</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Take a visual tour of COCSIT Latur. Explore photos of our computer and biotechnology laboratories, academic classrooms, sports championships, and national conferences.
          </p>
        </div>

        {/* Dynamic Gallery View */}
        <GalleryView initialImages={JSON.parse(JSON.stringify(images))} />
      </div>
    </div>
  );
}
