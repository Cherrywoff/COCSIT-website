"use client";

import { useState } from "react";
import { Clock, Users, ArrowRight, FileText, Search } from "lucide-react";
import Link from "next/link";

interface Department {
  id: string;
  name: string;
  code: string;
}

interface Course {
  id: string;
  name: string;
  code: string;
  degreeType: string;
  duration: string;
  eligibility: string;
  intake: number;
  syllabusUrl: string | null;
  departmentId: string;
  department?: Department;
}

interface CourseCatalogProps {
  initialCourses: Course[];
}

export default function CourseCatalog({ initialCourses }: CourseCatalogProps) {
  const [filter, setFilter] = useState<"ALL" | "UG" | "PG">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = initialCourses.filter((course) => {
    const matchesFilter = filter === "ALL" || course.degreeType === filter;
    const matchesSearch =
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.department?.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Search & Filters Panel */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl backdrop-blur-md">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search programs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-brand-gold transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-1.5 p-1 bg-zinc-900 border border-zinc-800/80 rounded-xl w-full md:w-auto">
          {[
            { label: "All Degrees", val: "ALL" },
            { label: "Undergraduate (UG)", val: "UG" },
            { label: "Postgraduate (PG)", val: "PG" },
          ].map((btn) => (
            <button
              key={btn.val}
              onClick={() => setFilter(btn.val as any)}
              className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                filter === btn.val
                  ? "bg-brand-gold text-brand-obsidian font-bold"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length === 0 ? (
          <div className="col-span-full text-center py-16 space-y-2">
            <p className="text-zinc-500">No courses match your criteria.</p>
            <button
              onClick={() => {
                setFilter("ALL");
                setSearchQuery("");
              }}
              className="text-xs text-brand-gold hover:underline font-semibold"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filteredCourses.map((course) => (
            <div
              key={course.id}
              className="glass-card rounded-2xl p-6 border border-zinc-800/60 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider ${
                    course.degreeType === "UG"
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-purple-500/10 text-purple-400"
                  }`}>
                    {course.degreeType} Program
                  </span>
                  <span className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-white">
                    {course.name}
                  </h3>
                  <span className="text-[11px] text-zinc-500 font-semibold block">
                    Dept: {course.department?.name || "COCSIT Academic"}
                  </span>
                </div>

                <div className="space-y-1 bg-zinc-950/40 border border-zinc-900 p-3 rounded-xl">
                  <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Eligibility</span>
                  <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                    {course.eligibility}
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-900 pt-4 space-y-4">
                <div className="flex justify-between items-center text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-zinc-600" />
                    Intake: <strong className="text-zinc-300 font-semibold">{course.intake} Seats</strong>
                  </span>
                  {course.syllabusUrl && (
                    <Link
                      href="/downloads"
                      className="text-zinc-400 hover:text-brand-gold flex items-center gap-1.5 transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Syllabus
                    </Link>
                  )}
                </div>

                <Link
                  href="/admissions"
                  className="btn-gold block w-full py-2.5 rounded-xl text-center text-xs font-semibold transition-all shadow-sm"
                >
                  Apply & Register
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
