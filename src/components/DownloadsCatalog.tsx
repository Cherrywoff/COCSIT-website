"use client";

import { useState } from "react";
import { FileText, Download, Search, Info } from "lucide-react";

interface DownloadItem {
  id: string;
  title: string;
  fileUrl: string;
  category: string;
}

interface DownloadsCatalogProps {
  initialDownloads: DownloadItem[];
}

export default function DownloadsCatalog({ initialDownloads }: DownloadsCatalogProps) {
  const [filter, setFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["ALL", "Syllabus", "Prospectus", "IQAC", "NAAC"];

  const filteredDownloads = initialDownloads.filter((doc) => {
    const matchesFilter = filter === "ALL" || doc.category.toUpperCase() === filter.toUpperCase();
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl backdrop-blur-md">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-brand-gold transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-zinc-900 border border-zinc-800/80 rounded-xl w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                filter === cat
                  ? "bg-brand-gold text-brand-obsidian font-bold"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Downloads List */}
      <div className="space-y-3">
        {filteredDownloads.map((doc) => (
          <div
            key={doc.id}
            className="glass-card rounded-2xl p-5 border border-zinc-800/60 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-brand-gold" />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-display font-semibold text-sm sm:text-base text-white">
                  {doc.title}
                </h3>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
                  {doc.category}
                </span>
              </div>
            </div>
            
            {/* Download button */}
            <a
              href={doc.fileUrl}
              download
              className="flex items-center gap-1.5 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white rounded-xl transition-all shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 text-brand-gold" />
              <span className="hidden sm:inline">Download PDF</span>
            </a>
          </div>
        ))}

        {filteredDownloads.length === 0 && (
          <div className="flex items-center gap-2 p-5 bg-zinc-950/40 border border-zinc-900 text-zinc-500 text-xs rounded-2xl justify-center">
            <Info className="w-4 h-4" />
            <span>No documents found in this criteria.</span>
          </div>
        )}
      </div>
    </div>
  );
}
