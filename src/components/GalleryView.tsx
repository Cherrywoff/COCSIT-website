"use client";

import { useState } from "react";
import { X, Maximize2 } from "lucide-react";

interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: string;
}

interface GalleryViewProps {
  initialImages: GalleryImage[];
}

export default function GalleryView({ initialImages }: GalleryViewProps) {
  const [filter, setFilter] = useState<string>("ALL");
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  const categories = ["ALL", "Campus", "Labs", "Events", "Sports"];

  const filteredImages = filter === "ALL"
    ? initialImages
    : initialImages.filter((img) => img.category.toUpperCase() === filter.toUpperCase());

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Category selector */}
      <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-zinc-950/40 border border-zinc-900 rounded-2xl max-w-md mx-auto backdrop-blur-md">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              filter === cat
                ? "bg-brand-gold text-brand-obsidian font-bold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((img) => (
          <div
            key={img.id}
            onClick={() => setActiveImage(img)}
            className="group relative aspect-square rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-900 shadow-lg cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.url}
              alt={img.caption}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
            {/* Hover overlay details */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 space-y-2">
              <span className="text-[9px] font-black uppercase text-brand-gold tracking-widest">
                {img.category}
              </span>
              <p className="text-white text-xs leading-relaxed font-semibold">
                {img.caption}
              </p>
              <div className="flex items-center gap-1 text-[10px] text-zinc-400 pt-1">
                <Maximize2 className="w-3.5 h-3.5 text-zinc-500" />
                Click to expand
              </div>
            </div>
          </div>
        ))}
        {filteredImages.length === 0 && (
          <p className="col-span-full text-center text-zinc-500 py-16">No images found in this category.</p>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-center items-center p-4 sm:p-10 animate-fade-in">
          {/* Close button */}
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Expanded Image container */}
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage.url}
              alt={activeImage.caption}
              className="object-contain max-w-full max-h-full rounded-2xl border border-zinc-800/80 shadow-2xl"
            />
          </div>

          {/* Details below image */}
          <div className="text-center mt-6 space-y-1.5 max-w-xl">
            <span className="text-[10px] font-black text-brand-gold uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full">
              {activeImage.category}
            </span>
            <p className="text-zinc-200 text-sm font-semibold">{activeImage.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
