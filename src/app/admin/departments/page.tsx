"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Building2, Plus, Edit2, Trash2, X, Check, Loader2, AlertCircle } from "lucide-react";

interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
}

export default function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);

  // Form state
  const [formData, setFormData] = useState({ name: "", code: "", description: "" });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fetchDepts = async () => {
    try {
      const { data, error } = await supabase
        .from("Department")
        .select("*")
        .order("name", { ascending: true });

      if (data && !error) {
        setDepartments(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepts();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleOpenAdd = () => {
    setEditingDept(null);
    setFormData({ name: "", code: "", description: "" });
    setFormError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (dept: Department) => {
    setEditingDept(dept);
    setFormData({ name: dept.name, code: dept.code, description: dept.description });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.code.trim() || !formData.description.trim()) {
      setFormError("All fields are required.");
      return;
    }

    setFormLoading(true);
    setFormError(null);

    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      const admin = storedUser ? JSON.parse(storedUser) : null;
      
      const payload = editingDept
        ? { table: "Department", id: editingDept.id, data: formData }
        : { table: "Department", data: formData };

      const method = editingDept ? "PUT" : "POST";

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
        fetchDepts(); // Refresh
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
    if (!confirm("Are you sure you want to delete this department? All linked courses and faculty will be removed.")) return;

    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      const admin = storedUser ? JSON.parse(storedUser) : null;
      
      const response = await fetch(`/api/admin/data?table=Department&id=${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${admin?.id || ""}`,
        },
      });

      if (response.ok) {
        setDepartments((prev) => prev.filter((d) => d.id !== id));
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
        <span className="text-sm text-zinc-500 font-medium">Loading departments...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header bar */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-black text-3xl text-white tracking-tight">
            Departments Manager
          </h1>
          <p className="text-zinc-500 text-sm">
            View and manage all college academic schools.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="btn-gold px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Department
        </button>
      </div>

      {/* Grid list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="glass-card rounded-2xl p-6 border border-zinc-800/60 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-brand-gold" />
                </div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest bg-zinc-950 border border-zinc-900 px-3 py-1 rounded-full">
                  Code: {dept.code}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                School of {dept.name}
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                {dept.description}
              </p>
            </div>

            <div className="border-t border-zinc-900 pt-4 flex justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(dept)}
                className="text-zinc-400 hover:text-brand-gold transition-colors p-2 rounded-lg bg-zinc-950 border border-zinc-900 cursor-pointer"
                title="Edit Department"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(dept.id)}
                className="text-zinc-400 hover:text-rose-400 transition-colors p-2 rounded-lg bg-zinc-950 border border-zinc-900 cursor-pointer"
                title="Delete Department"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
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
                {editingDept ? "Edit Department" : "Add Department"}
              </h3>
              <p className="text-zinc-500 text-xs">Configure the academic department details below.</p>
            </div>

            {formError && (
              <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl animate-fade-in">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Department Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  placeholder="e.g. Computer Application"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Department Code (Short)</label>
                <input
                  type="text"
                  name="code"
                  required
                  value={formData.code}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  placeholder="e.g. CA"
                  disabled={!!editingDept} // Lock code editing to prevent broken references
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Description</label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  placeholder="Details of the department curriculum..."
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
                    Save Department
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
