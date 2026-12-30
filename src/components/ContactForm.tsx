"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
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
      className="mt-16 scroll-mt-24 rounded-2xl border border-[#2a2242] bg-[#110e1b]/85 p-7 md:p-9"
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-purple-300">
            <Mail className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
            <span>07 // CONTACT</span>
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#f5f3ff]">
            Get in Touch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d4cde6]">
            Open to internships and graduate Software Engineering, Applied AI, and Robotics/IoT roles
            across Australia (SEL703 placement from 22 February 2027).
          </p>

          <div className="mt-5 space-y-2.5 font-mono text-xs text-[#d4cde6]">
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              <a href={`mailto:${profile.contact.email}`} className="text-purple-300 hover:underline">
                {profile.contact.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              <span>{profile.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              <span>{profile.location}</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1 block font-mono text-xs text-[#d4cde6]">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Chen"
                className="w-full rounded-lg border border-[#2a2242] bg-[#090710] px-3.5 py-2.5 text-sm text-[#f5f3ff] placeholder-[#6f668c] focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1 block font-mono text-xs text-[#d4cde6]">
                Your Email *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-lg border border-[#2a2242] bg-[#090710] px-3.5 py-2.5 text-sm text-[#f5f3ff] placeholder-[#6f668c] focus:border-purple-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-company" className="mb-1 block font-mono text-xs text-[#d4cde6]">
              Company / Opportunity (Optional)
            </label>
            <input
              id="contact-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Graduate Robotics SWE — Melbourne"
              className="w-full rounded-lg border border-[#2a2242] bg-[#090710] px-3.5 py-2.5 text-sm text-[#f5f3ff] placeholder-[#6f668c] focus:border-purple-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1 block font-mono text-xs text-[#d4cde6]">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role, team, or interview details..."
              className="w-full rounded-lg border border-[#2a2242] bg-[#090710] px-3.5 py-2.5 text-sm text-[#f5f3ff] placeholder-[#6f668c] focus:border-purple-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.28)] transition hover:bg-purple-500 disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
            </button>

            {status === "fallback" && (
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-2 rounded-lg border border-purple-500/50 bg-purple-500/10 px-4 py-2.5 text-sm font-medium text-purple-300 transition hover:bg-purple-500/20"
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
                    ? "text-purple-300"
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
