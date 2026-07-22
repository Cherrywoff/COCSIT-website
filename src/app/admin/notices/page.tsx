"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Bell, Plus, Edit2, Trash2, X, Check, Loader2, AlertCircle, Calendar, Flag } from "lucide-react";

interface Notice {
  id: string;
  title: string;
  content: string;
  category: string;
  isUrgent: boolean;
  fileUrl: string | null;
  publishDate: string;
}

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Academic",
    isUrgent: false,
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fetchNotices = async () => {
    try {
      const { data, error } = await supabase
        .from("Notice")
        .select("*")
        .order("publishDate", { ascending: false });

      if (data && !error) {
        setNotices(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  const handleOpenAdd = () => {
    setEditingNotice(null);
    setFormData({
      title: "",
      content: "",
      category: "Academic",
      isUrgent: false,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (notice: Notice) => {
    setEditingNotice(notice);
    setFormData({
      title: notice.title,
      content: notice.content,
      category: notice.category,
      isUrgent: notice.isUrgent,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      setFormError("Title and content are required.");
      return;
    }

    setFormLoading(true);
    setFormError(null);

    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      const admin = storedUser ? JSON.parse(storedUser) : null;
      
      const payload = editingNotice
        ? { table: "Notice", id: editingNotice.id, data: formData }
        : { table: "Notice", data: { ...formData, publishDate: new Date().toISOString() } };

      const method = editingNotice ? "PUT" : "POST";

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
        fetchNotices(); // Refresh lists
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
    if (!confirm("Are you sure you want to delete this notice?")) return;

    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      const admin = storedUser ? JSON.parse(storedUser) : null;
      
      const response = await fetch(`/api/admin/data?table=Notice&id=${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${admin?.id || ""}`,
        },
      });

      if (response.ok) {
        setNotices((prev) => prev.filter((n) => n.id !== id));
      } else {
        const result = await response.json();
        alert(`Deletion failed: ${result.error}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="w-8 h-8 text-brand-gold animate-spin" />
        <span className="text-sm text-zinc-500 font-medium">Loading notices bulletin...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header bar */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-black text-3xl text-white tracking-tight">
            Notices Bulletin
          </h1>
          <p className="text-zinc-500 text-sm">
            Publish academic bulletins, exam announcements, and general news notices.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="btn-gold px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Publish Notice
        </button>
      </div>

      {/* Notices grid list */}
      <div className="space-y-4 max-w-4xl">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className={`glass-card p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 ${
              notice.isUrgent
                ? "border-amber-500/20 bg-amber-500/[0.01]"
                : "border-zinc-800/60"
            }`}
          >
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-zinc-500 font-semibold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-zinc-600" />
                  {formatDate(notice.publishDate)}
                </span>
                <span
                  className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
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
                  <span className="flex items-center gap-1.5 text-[9px] font-black text-amber-500 uppercase tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    Urgent Announcement
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-base md:text-lg text-white">
                {notice.title}
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed max-w-3xl">
                {notice.content}
              </p>
            </div>

            <div className="flex gap-2 shrink-0 w-full md:w-auto pt-2 md:pt-0 justify-end border-t border-zinc-900/60 md:border-t-0">
              <button
                onClick={() => handleOpenEdit(notice)}
                className="text-zinc-400 hover:text-brand-gold transition-colors p-2 rounded-lg bg-zinc-950 border border-zinc-900 cursor-pointer"
                title="Edit Notice"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(notice.id)}
                className="text-zinc-400 hover:text-rose-400 transition-colors p-2 rounded-lg bg-zinc-950 border border-zinc-900 cursor-pointer"
                title="Delete Notice"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Notice Modal */}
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
                {editingNotice ? "Edit Notice" : "Publish Notice"}
              </h3>
              <p className="text-zinc-500 text-xs">Broadcast announcement bulletins on the website ticker and feeds.</p>
            </div>

            {formError && (
              <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl animate-fade-in">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Notice Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  placeholder="e.g. Winter 2026 Examination Schedule"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Examination">Examination</option>
                    <option value="Admission">Admission</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="space-y-1.5 flex flex-col justify-end pb-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-zinc-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="isUrgent"
                      checked={formData.isUrgent}
                      onChange={handleChange}
                      className="w-4 h-4 rounded bg-brand-obsidian border border-zinc-800 text-brand-gold focus:ring-0 focus:ring-offset-0 focus:outline-none cursor-pointer"
                    />
                    <span>Mark Urgent</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Notice Content</label>
                <textarea
                  name="content"
                  required
                  rows={4}
                  value={formData.content}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  placeholder="Details of the announcement..."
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
                    Broadcasting...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    Publish Notice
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
