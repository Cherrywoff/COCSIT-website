"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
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
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message content is required";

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
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: "N/A",
          courseInterest: `Contact Desk: ${formData.subject}`,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        <h3 className="font-display font-bold text-xl text-white">Message Transmitted!</h3>
        <p className="text-zinc-400 text-sm max-w-sm mx-auto leading-relaxed">
          Your contact form message has been successfully logged. The office desk will review your details and revert back.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-xs font-semibold text-brand-gold hover:underline mt-2 cursor-pointer"
        >
          Submit another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-zinc-950/40 border border-zinc-900 p-6 md:p-8 rounded-3xl backdrop-blur-md">
      <div className="space-y-1">
        <h3 className="font-display font-bold text-lg text-white">Contact Administrative Office</h3>
        <p className="text-zinc-500 text-xs">Reach out for general queries, transcripts, certificates, or approvals.</p>
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Error submitting message. Please try again.</span>
        </div>
      )}

      {/* Name */}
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

      {/* Email */}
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

      {/* Subject */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-zinc-400">Subject</label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          disabled={status === "loading"}
          className={`w-full bg-brand-obsidian border rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors ${
            errors.subject ? "border-rose-500 focus:border-rose-500" : "border-zinc-800 focus:border-brand-gold"
          }`}
          placeholder="e.g. Transcript Request"
        />
        {errors.subject && <p className="text-[10px] text-rose-500 font-medium">{errors.subject}</p>}
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-zinc-400">Message Content</label>
        <textarea
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          disabled={status === "loading"}
          className={`w-full bg-brand-obsidian border rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors ${
            errors.message ? "border-rose-500 focus:border-rose-500" : "border-zinc-800 focus:border-brand-gold"
          }`}
          placeholder="Detailed description of your inquiries..."
        />
        {errors.message && <p className="text-[10px] text-rose-500 font-medium">{errors.message}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Transmitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
