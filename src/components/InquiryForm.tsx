"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface Course {
  id: string;
  name: string;
  code: string;
}

interface InquiryFormProps {
  courses: Course[];
}

export default function InquiryForm({ courses }: InquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    courseInterest: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!formData.courseInterest) newErrors.courseInterest = "Please select a course";
    if (!formData.message.trim()) newErrors.message = "Please enter your message";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", courseInterest: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  if (status === "success") {
    return (
      <div className="bg-emerald-500/[0.03] border border-emerald-500/20 rounded-3xl p-8 text-center space-y-4 animate-fade-in">
        <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
        </div>
        <h3 className="font-display font-bold text-xl text-white">Inquiry Submitted!</h3>
        <p className="text-zinc-400 text-sm max-w-sm mx-auto leading-relaxed">
          Thank you for your interest in COCSIT. Our admissions coordinator will contact you shortly via email or phone.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-xs font-semibold text-brand-gold hover:underline mt-2 cursor-pointer"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-zinc-950/40 border border-zinc-900 p-6 md:p-8 rounded-3xl backdrop-blur-md">
      <div className="space-y-1">
        <h3 className="font-display font-bold text-lg text-white">Admissions Enquiry</h3>
        <p className="text-zinc-500 text-xs">Fill out this quick form and our counselors will get in touch with you.</p>
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Something went wrong. Please try again later.</span>
        </div>
      )}

      {/* Full Name */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-zinc-400">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={status === "loading"}
          className={`w-full bg-brand-obsidian border rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors ${
            errors.name ? "border-rose-500 focus:border-rose-500" : "border-zinc-800 focus:border-brand-gold"
          }`}
          placeholder="e.g. John Doe"
        />
        {errors.name && <p className="text-[10px] text-rose-500 font-medium">{errors.name}</p>}
      </div>

      {/* Grid: Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-400">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className={`w-full bg-brand-obsidian border rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors ${
              errors.email ? "border-rose-500 focus:border-rose-500" : "border-zinc-800 focus:border-brand-gold"
            }`}
            placeholder="e.g. john@example.com"
          />
          {errors.email && <p className="text-[10px] text-rose-500 font-medium">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-400">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            disabled={status === "loading"}
            className={`w-full bg-brand-obsidian border rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors ${
              errors.phone ? "border-rose-500 focus:border-rose-500" : "border-zinc-800 focus:border-brand-gold"
            }`}
            placeholder="e.g. 9876543210"
          />
          {errors.phone && <p className="text-[10px] text-rose-500 font-medium">{errors.phone}</p>}
        </div>
      </div>

      {/* Course Selection */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-zinc-400">Program of Interest</label>
        <select
          name="courseInterest"
          value={formData.courseInterest}
          onChange={handleChange}
          disabled={status === "loading"}
          className={`w-full bg-brand-obsidian border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors ${
            errors.courseInterest ? "border-rose-500 focus:border-rose-500" : "border-zinc-800 focus:border-brand-gold"
          }`}
        >
          <option value="" className="bg-zinc-950 text-zinc-600">Select a course...</option>
          {courses.map((course) => (
            <option key={course.id} value={course.code} className="bg-zinc-950 text-zinc-300">
              {course.name} ({course.code})
            </option>
          ))}
        </select>
        {errors.courseInterest && <p className="text-[10px] text-rose-500 font-medium">{errors.courseInterest}</p>}
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-zinc-400">Message / Questions</label>
        <textarea
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          disabled={status === "loading"}
          className={`w-full bg-brand-obsidian border rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors ${
            errors.message ? "border-rose-500 focus:border-rose-500" : "border-zinc-800 focus:border-brand-gold"
          }`}
          placeholder="Enter details of your academic background or inquiries..."
        />
        {errors.message && <p className="text-[10px] text-rose-500 font-medium">{errors.message}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit Inquiry
          </>
        )}
      </button>
    </form>
  );
}
