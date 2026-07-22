"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { GraduationCap, Plus, Edit2, Trash2, X, Check, Loader2, AlertCircle, Clock, Users } from "lucide-react";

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

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    degreeType: "UG",
    duration: "3 Years",
    eligibility: "",
    intake: 60,
    departmentId: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const { data: deptData } = await supabase
        .from("Department")
        .select("*")
        .order("name", { ascending: true });

      const { data: courseData } = await supabase
        .from("Course")
        .select("*, department:Department(*)")
        .order("name", { ascending: true });

      if (deptData) setDepartments(deptData);
      if (courseData) setCourses(courseData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const val = e.target.name === "intake" ? parseInt(e.target.value) || 0 : e.target.value;
    setFormData((prev) => ({ ...prev, [e.target.name]: val }));
  };

  const handleOpenAdd = () => {
    setEditingCourse(null);
    setFormData({
      name: "",
      code: "",
      degreeType: "UG",
      duration: "3 Years",
      eligibility: "",
      intake: 60,
      departmentId: departments[0]?.id || "",
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (course: Course) => {
    setEditingCourse(course);
    setFormData({
      name: course.name,
      code: course.code,
      degreeType: course.degreeType,
      duration: course.duration,
      eligibility: course.eligibility,
      intake: course.intake,
      departmentId: course.departmentId,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.code.trim() || !formData.eligibility.trim() || !formData.departmentId) {
      setFormError("Please fill in all required fields.");
      return;
    }

    setFormLoading(true);
    setFormError(null);

    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      const admin = storedUser ? JSON.parse(storedUser) : null;
      
      const payload = editingCourse
        ? { table: "Course", id: editingCourse.id, data: formData }
        : { table: "Course", data: formData };

      const method = editingCourse ? "PUT" : "POST";

      const response = await fetch("/api/admin/data", {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${admin?.id || ""}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        setFormError(result.error || "Operation failed.");
      } else {
        fetchData(); // Refresh lists
        setModalOpen(false);
      }
    } catch (err) {
      console.error(err);
      setFormError("Connection error.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this course from the catalog?")) return;

    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      const admin = storedUser ? JSON.parse(storedUser) : null;
      
      const response = await fetch(`/api/admin/data?table=Course&id=${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${admin?.id || ""}`,
        },
      });

      if (response.ok) {
        setCourses((prev) => prev.filter((c) => c.id !== id));
      } else {
        const result = await response.json();
        alert(`Deletion failed: ${result.error}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="w-8 h-8 text-brand-gold animate-spin" />
        <span className="text-sm text-zinc-500 font-medium">Loading courses registry...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header bar */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-black text-3xl text-white tracking-tight">
            Courses Catalog
          </h1>
          <p className="text-zinc-500 text-sm">
            Configure academic undergraduate and postgraduate degree courses.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          disabled={departments.length === 0}
          className="btn-gold px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Course
        </button>
      </div>

      {departments.length === 0 && (
        <div className="flex items-center gap-2.5 p-4 bg-amber-500/10 border border-amber-500/20 text-brand-gold text-xs rounded-2xl">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>Please create at least one Department first before adding courses.</span>
        </div>
      )}

      {/* Grid of Courses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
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
                  {course.name} ({course.code})
                </h3>
                <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider block">
                  Dept: {course.department?.name || "Unassigned"}
                </span>
              </div>

              <div className="space-y-1 bg-zinc-950/40 p-3 rounded-xl border border-zinc-900/60">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Eligibility</span>
                <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                  {course.eligibility}
                </p>
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-4 flex justify-between items-center">
              <span className="text-xs text-zinc-500 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-zinc-600" />
                Intake: <strong className="text-zinc-300 font-bold">{course.intake} Seats</strong>
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenEdit(course)}
                  className="text-zinc-400 hover:text-brand-gold transition-colors p-2 rounded-lg bg-zinc-950 border border-zinc-900 cursor-pointer"
                  title="Edit Course"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(course.id)}
                  className="text-zinc-400 hover:text-rose-400 transition-colors p-2 rounded-lg bg-zinc-950 border border-zinc-900 cursor-pointer"
                  title="Delete Course"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="space-y-1">
              <h3 className="font-display font-black text-xl text-white">
                {editingCourse ? "Edit Course" : "Add Course"}
              </h3>
              <p className="text-zinc-500 text-xs">Configure the curriculum details below.</p>
            </div>

            {formError && (
              <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl animate-fade-in">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Course Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  placeholder="e.g. Bachelor of Computer Applications"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Course Code</label>
                  <input
                    type="text"
                    name="code"
                    required
                    value={formData.code}
                    onChange={handleChange}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    placeholder="e.g. BCA"
                    disabled={!!editingCourse}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Intake Capacity</label>
                  <input
                    type="number"
                    name="intake"
                    required
                    value={formData.intake}
                    onChange={handleChange}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    placeholder="e.g. 60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Degree Tier</label>
                  <select
                    name="degreeType"
                    value={formData.degreeType}
                    onChange={handleChange}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="UG">Undergraduate (UG)</option>
                    <option value="PG">Postgraduate (PG)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Duration</label>
                  <input
                    type="text"
                    name="duration"
                    required
                    value={formData.duration}
                    onChange={handleChange}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    placeholder="e.g. 3 Years"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Parent Department</label>
                <select
                  name="departmentId"
                  value={formData.departmentId}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                >
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      Department of {dept.name} ({dept.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Eligibility requirements</label>
                <textarea
                  name="eligibility"
                  required
                  rows={2}
                  value={formData.eligibility}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  placeholder="e.g. 12th pass in Science stream..."
                />
              </div>

              <button
                type="submit"
                disabled={formLoading}
                className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold disabled:opacity-50 cursor-pointer"
              >
                {formLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    Save Course
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
