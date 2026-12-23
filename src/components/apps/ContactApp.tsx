"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { OWNER_CONFIG } from "@/data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactApp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      next.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please write a message of at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-5 text-zinc-100 md:p-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-white">Get in Touch</h2>
        <p className="text-xs text-zinc-400">
          Open to connecting about software development, internships, and interesting builds.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
        {/* Info cards */}
        <div className="space-y-2.5 md:col-span-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-violet-300">
              <Mail className="h-3.5 w-3.5" />
              Email {OWNER_CONFIG.emailIsPlaceholder ? "(Placeholder)" : ""}
            </div>
            <p className="break-all text-xs text-zinc-200">{OWNER_CONFIG.email}</p>
          </div>

          <a
            href={OWNER_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-violet-400/35 hover:bg-white/[0.06]"
          >
            <div>
              <div className="mb-1 flex items-center gap-2 text-xs font-medium text-violet-300">
                <Code2 className="h-3.5 w-3.5" />
                GitHub
              </div>
              <p className="text-xs text-zinc-200">github.com/{OWNER_CONFIG.handle}</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-zinc-400" />
          </a>

          <a
            href={OWNER_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-violet-400/35 hover:bg-white/[0.06]"
          >
            <div>
              <div className="mb-1 flex items-center gap-2 text-xs font-medium text-violet-300">
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn {OWNER_CONFIG.linkedinIsPlaceholder ? "(Placeholder)" : ""}
              </div>
              <p className="truncate text-xs text-zinc-200">Configure URL in portfolio.ts</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-zinc-400" />
          </a>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-violet-300">
              <MapPin className="h-3.5 w-3.5" />
              Location
            </div>
            <p className="text-xs text-zinc-200">{OWNER_CONFIG.location}</p>
          </div>
        </div>

        {/* Contact form */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:col-span-3">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15">
                <CheckCircle2 className="h-6 w-6 text-emerald-300" />
              </div>
              <h3 className="text-sm font-semibold text-white">Form Validated (Demo State)</h3>
              <p className="max-w-xs text-xs leading-relaxed text-zinc-400">
                Your message passed client-side validation. Because no backend mail service is
                configured yet, nothing was actually sent over the network.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-2 rounded-lg border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
              >
                Send Another Test
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
              <div>
                <label htmlFor="contact-name" className="mb-1 block text-xs font-medium text-zinc-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-sm text-white placeholder-zinc-500 transition focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
                />
                {errors.name && <p className="mt-1 text-[11px] text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1 block text-xs font-medium text-zinc-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-sm text-white placeholder-zinc-500 transition focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
                />
                {errors.email && <p className="mt-1 text-[11px] text-rose-400">{errors.email}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-xs font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Say hello or ask about a project..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-sm text-white placeholder-zinc-500 transition focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
                />
                {errors.message && (
                  <p className="mt-1 text-[11px] text-rose-400">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-400"
              >
                <Send className="h-4 w-4" />
                Submit Message
              </button>

              <div className="flex items-start gap-2 rounded-lg border border-white/8 bg-black/25 px-3 py-2 text-[11px] text-zinc-400">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                <span>
                  Client-side validation only — connect a backend or form service before deploying
                  for live email delivery.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
