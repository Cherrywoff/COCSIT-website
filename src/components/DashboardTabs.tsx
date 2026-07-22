"use client";

import { useState } from "react";
import { FileText, Calendar, MapPin, ArrowRight, Bell, Share2 } from "lucide-react";
import Link from "next/link";

interface Notice {
  id: string;
  title: string;
  content: string;
  category: string;
  isUrgent: boolean;
  fileUrl: string | null;
  publishDate: string | Date;
}

interface NewsEvent {
  id: string;
  title: string;
  content: string;
  imageUrl: string | null;
  category: string;
  date: string | Date;
  location: string | null;
}

interface DashboardTabsProps {
  initialNotices: Notice[];
  initialNews: NewsEvent[];
}

export default function DashboardTabs({ initialNotices, initialNews }: DashboardTabsProps) {
  const [activeTab, setActiveTab] = useState<"notices" | "news">("notices");

  const formatDate = (dateInput: string | Date) => {
    const d = new Date(dateInput);
    return d.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-8">
      {/* Tabs Selector */}
      <div className="flex justify-center border-b border-zinc-800/80 max-w-md mx-auto">
        <button
          onClick={() => setActiveTab("notices")}
          className={`flex-1 py-3 text-center text-sm font-semibold transition-all duration-300 relative cursor-pointer ${
            activeTab === "notices"
              ? "text-brand-gold font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Official Notices
          {activeTab === "notices" && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("news")}
          className={`flex-1 py-3 text-center text-sm font-semibold transition-all duration-300 relative cursor-pointer ${
            activeTab === "news"
              ? "text-brand-gold font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Campus News & Events
          {activeTab === "news" && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
          )}
        </button>
      </div>

      {/* Tabs Content */}
      <div className="min-h-[400px]">
        {activeTab === "notices" ? (
          <div className="space-y-4 max-w-4xl mx-auto">
            {initialNotices.length === 0 ? (
              <p className="text-center text-zinc-500 py-10">No recent notices available.</p>
            ) : (
              initialNotices.map((notice) => (
                <div
                  key={notice.id}
                  className={`glass-card p-5 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 ${
                    notice.isUrgent
                      ? "border-amber-500/25 bg-amber-500/[0.02]"
                      : "border-zinc-800/60"
                  }`}
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-zinc-500">
                        {formatDate(notice.publishDate)}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          notice.category === "Admission"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : notice.category === "Examination"
                            ? "bg-rose-500/10 text-rose-400"
                            : notice.category === "Academic"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-zinc-700/20 text-zinc-400"
                        }`}
                      >
                        {notice.category}
                      </span>
                      {notice.isUrgent && (
                        <span className="flex items-center gap-1.5 text-[10px] font-bold text-amber-500 animate-pulse uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          Urgent
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-base md:text-lg text-white hover:text-brand-gold transition-colors duration-150">
                      {notice.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
                      {notice.content}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center w-full md:w-auto pt-2 md:pt-0">
                    {notice.fileUrl ? (
                      <Link
                        href="/downloads"
                        className="flex items-center justify-center gap-2 w-full md:w-auto px-4 py-2 border border-zinc-800 hover:border-brand-gold/40 rounded-lg text-xs font-semibold text-zinc-300 hover:text-white hover:bg-zinc-900 transition-all duration-200"
                      >
                        <FileText className="w-4 h-4 text-brand-gold" />
                        Download Attachment
                      </Link>
                    ) : (
                      <span className="text-xs text-zinc-600 italic">No attachment</span>
                    )}
                  </div>
                </div>
              ))
            )}
            <div className="text-center pt-6">
              <Link
                href="/downloads"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold hover:text-white transition-colors group"
              >
                View All Bulletins
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {initialNews.length === 0 ? (
              <p className="col-span-full text-center text-zinc-500 py-10">No recent news available.</p>
            ) : (
              initialNews.map((news) => (
                <article
                  key={news.id}
                  className="glass-card rounded-2xl overflow-hidden border border-zinc-800/60 flex flex-col group h-full"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                    {news.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={news.imageUrl}
                        alt={news.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-600">
                        Image Unavailable
                      </div>
                    )}
                    <span className="absolute top-3 left-3 bg-brand-obsidian/80 backdrop-blur-sm border border-zinc-800 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                      {news.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                        <Calendar className="w-3.5 h-3.5 text-zinc-600" />
                        {formatDate(news.date)}
                        {news.location && (
                          <>
                            <span className="text-zinc-700">•</span>
                            <MapPin className="w-3.5 h-3.5 text-zinc-600" />
                            <span className="truncate">{news.location}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-base text-white group-hover:text-brand-gold transition-colors duration-150 leading-snug line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                        {news.content}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-zinc-900">
                      <Link
                        href="/gallery"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-brand-gold transition-colors group"
                      >
                        Read Event Highlights
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
