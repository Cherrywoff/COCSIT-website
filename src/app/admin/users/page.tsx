"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Users, UserPlus, Mail, ShieldAlert, Loader2, AlertCircle, X, Check, Trash2, Search } from "lucide-react";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  password?: string;
  createdAt: string;
}

export default function UserManagerPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // Reference lists for sync dropdowns
  const [faculties, setFaculties] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "TEACHER",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from("UserProfile")
        .select("*")
        .order("createdAt", { ascending: false });

      if (data && !error) {
        setUsers(data);
      }
    } catch (err) {
      console.error("Error fetching user profiles:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReferences = async () => {
    try {
      const { data: fac } = await supabase.from("Faculty").select("id, name, email");
      const { data: stud } = await supabase.from("Student").select("id, name, email");
      if (fac) setFaculties(fac);
      if (stud) setStudents(stud);
    } catch (e) {
      console.warn("Failed to load user manager sync references:", e);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchReferences();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegisterUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.role) {
      setFormError("All fields are required. Please select a registered student/teacher.");
      return;
    }

    setFormLoading(true);
    setFormError(null);
    setFormSuccess(false);

    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      if (!storedUser) return;
      const adminSession = JSON.parse(storedUser);
      
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminSession.id}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        setFormError(result.error || "Failed to create user account.");
      } else {
        setFormSuccess(true);
        setFormData({ name: "", email: "", password: "", role: "TEACHER" });
        fetchUsers(); // Refresh list
        setTimeout(() => {
          setModalOpen(false);
          setFormSuccess(false);
        }, 1500);
      }
    } catch (err) {
      console.error("Error calling admin registration API:", err);
      setFormError("Network error. Please check server logs.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this login account? This will not affect their academic profile.")) return;
    try {
      const storedUser = localStorage.getItem("cocsit_admin_user");
      if (!storedUser) return;
      const adminSession = JSON.parse(storedUser);

      const response = await fetch(`/api/admin/data?table=UserProfile&id=${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${adminSession.id}`,
        },
      });

      if (response.ok) {
        setUsers((prev) => prev.filter((u) => u.id !== id));
      } else {
        const result = await response.json();
        alert(`Deletion failed: ${result.error}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenModal = () => {
    fetchReferences(); // Reload live lists
    setFormData({ name: "", email: "", password: "", role: "TEACHER" });
    setFormError(null);
    setFormSuccess(false);
    setModalOpen(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-black text-3xl text-white tracking-tight">
            User Manager
          </h1>
          <p className="text-zinc-500 text-sm">
            Add and manage institutional roles: HODs, Principals, Teachers, and Students.
          </p>
        </div>
        <button
          onClick={handleOpenModal}
          className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg shadow-brand-gold/10 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <UserPlus className="w-4.5 h-4.5" />
          Add User Account
        </button>
      </div>

      {/* Users table */}
      <div className="glass-card rounded-2xl border border-zinc-800/60 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase tracking-wider">
                <th className="px-6 py-3.5">Full Name</th>
                <th className="px-6 py-3.5">Email Address</th>
                <th className="px-6 py-3.5">Password</th>
                <th className="px-6 py-3.5">Assigned Role</th>
                <th className="px-6 py-3.5">Registered Date</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/60 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-zinc-500">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2 text-brand-gold" />
                    Fetching user registries...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-zinc-500 italic">
                    No registered user accounts found.
                  </td>
                </tr>
              ) : (
                users.map((profile) => (
                  <tr key={profile.id} className="hover:bg-zinc-950/20 text-zinc-300 transition-colors">
                    <td className="px-6 py-4 font-bold text-white">
                      {profile.name}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-zinc-400">
                      {profile.email}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-zinc-500">
                      {profile.password || "••••••••"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          profile.role === "ADMIN"
                            ? "bg-rose-500/10 text-rose-400"
                            : profile.role === "PRINCIPAL"
                            ? "bg-amber-500/10 text-brand-gold"
                            : profile.role === "HOD"
                            ? "bg-purple-500/10 text-purple-400"
                            : profile.role === "TEACHER"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        {profile.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-500 text-xs">
                      {new Date(profile.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {profile.role !== "ADMIN" && (
                        <button
                          onClick={() => handleDeleteUser(profile.id)}
                          className="text-zinc-600 hover:text-rose-400 transition-colors p-1.5 rounded-lg hover:bg-rose-500/5 cursor-pointer"
                          title="Delete User"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-6 relative shadow-2xl">
            {/* Close */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="space-y-1">
              <h3 className="font-display font-black text-xl text-white">Create User Account</h3>
              <p className="text-zinc-500 text-xs">Establish credentials linking to your academic roster.</p>
            </div>

            {formError && (
              <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl animate-fade-in">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            {formSuccess && (
              <div className="flex items-start gap-2.5 p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl animate-fade-in">
                <Check className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>User account registered successfully!</span>
              </div>
            )}

            <form onSubmit={handleRegisterUser} className="space-y-4">
              {/* Role Select (First) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Security Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={(e) => {
                    handleChange(e);
                    // Clear synced name/email when role changes to prevent wrong values
                    setFormData(prev => ({ ...prev, name: "", email: "", role: e.target.value }));
                  }}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="PRINCIPAL">Principal</option>
                  <option value="HOD">HOD (Head of Department)</option>
                  <option value="TEACHER">Teacher / Assistant Professor</option>
                  <option value="STUDENT">Student</option>
                </select>
              </div>

              {/* Roster Search Dropdown (Synced to chosen role) */}
              {formData.role === "STUDENT" ? (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="text-xs font-semibold text-brand-gold flex items-center gap-1">
                    <Search className="w-3.5 h-3.5" />
                    Select Registered Student
                  </label>
                  <select
                    required
                    onChange={(e) => {
                      const id = e.target.value;
                      if (!id) return;
                      const matched = students.find(s => s.id === id);
                      if (matched) {
                        setFormData(prev => ({ ...prev, name: matched.name, email: matched.email }));
                      }
                    }}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="">-- Choose Student from Roster --</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.email})</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="text-xs font-semibold text-brand-gold flex items-center gap-1">
                    <Search className="w-3.5 h-3.5" />
                    Select Registered Faculty Member
                  </label>
                  <select
                    required
                    onChange={(e) => {
                      const id = e.target.value;
                      if (!id) return;
                      const matched = faculties.find(f => f.id === id);
                      if (matched) {
                        setFormData(prev => ({ ...prev, name: matched.name, email: matched.email }));
                      }
                    }}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="">-- Choose Faculty from Roster --</option>
                    {faculties.map(f => (
                      <option key={f.id} value={f.id}>{f.name} ({f.email})</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Full Name (Autopopulated) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  readOnly
                  value={formData.name}
                  className="w-full bg-zinc-950 border border-zinc-900 text-zinc-400 rounded-xl px-4 py-2.5 text-xs focus:outline-none cursor-not-allowed"
                  placeholder="Select student/faculty from dropdown above"
                />
              </div>

              {/* Email (Autopopulated) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  readOnly
                  value={formData.email}
                  className="w-full bg-zinc-950 border border-zinc-900 text-zinc-400 rounded-xl px-4 py-2.5 text-xs focus:outline-none cursor-not-allowed"
                  placeholder="Select student/faculty from dropdown above"
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">Temporary Password</label>
                <input
                  type="text"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-700 focus:outline-none"
                  placeholder="Min 6 characters"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={formLoading}
                className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold disabled:opacity-50 cursor-pointer"
              >
                {formLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Registering Account...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    Create User Credentials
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
