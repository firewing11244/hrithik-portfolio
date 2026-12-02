"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      company ? `Portfolio Inquiry — ${name} (${company})` : `Portfolio Inquiry — ${name || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `${message}\n\n---\nFrom: ${name} (${email})${company ? `\nCompany/Role: ${company}` : ""}`
    );
    return `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });

      const data = (await res.json()) as { ok?: boolean; configured?: boolean; error?: string };
      if (res.ok && data.ok) {
        setStatus("sent");
        setFeedback("Message sent directly to Hrithik. Thank you for reaching out!");
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      } else if (res.status === 503 && data.configured === false) {
        setStatus("fallback");
        setFeedback(data.error || "Email relay not configured yet; send via your email app below.");
      } else {
        setStatus("error");
        setFeedback(data.error || "Could not send message. Please check your inputs.");
      }
    } catch {
      setStatus("fallback");
      setFeedback("Network issue reaching API. You can send the pre-filled email directly below.");
    }
  };

  return (
    <section
      id="contact"
      className="mt-16 scroll-mt-24 rounded-2xl border border-slate-800 bg-[#111827]/75 p-7 md:p-9"
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-mono text-xs text-sky-400">07 // CONTACT</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100">
            Get in Touch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Open to internships and graduate Software Engineering, Applied AI, and Robotics roles
            across Australia (available from 15 January 2027).
          </p>

          <div className="mt-5 space-y-2 font-mono text-xs text-slate-300">
            <p>
              <span className="text-slate-500">Email: </span>
              <a href={`mailto:${profile.contact.email}`} className="text-sky-400 hover:underline">
                {profile.contact.email}
              </a>
            </p>
            <p>
              <span className="text-slate-500">Phone: </span>
              <span>{profile.contact.phone}</span>
            </p>
            <p>
              <span className="text-slate-500">Location: </span>
              <span>{profile.location}</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1 block font-mono text-xs text-slate-300">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Chen"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1 block font-mono text-xs text-slate-300">
                Your Email *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-company" className="mb-1 block font-mono text-xs text-slate-300">
              Company / Opportunity (Optional)
            </label>
            <input
              id="contact-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Graduate Robotics SWE — Melbourne"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1 block font-mono text-xs text-slate-300">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role, team, or interview details..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
            </button>

            {status === "fallback" && (
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-500/50 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Pre-Filled Email App</span>
              </a>
            )}
          </div>

          {feedback && (
            <p
              className={`flex items-center gap-2 font-mono text-xs ${
                status === "sent"
                  ? "text-emerald-400"
                  : status === "fallback"
                    ? "text-sky-300"
                    : "text-red-400"
              }`}
            >
              {status === "sent" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              <span>{feedback}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
