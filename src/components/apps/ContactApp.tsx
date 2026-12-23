"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Mail, MapPin } from "lucide-react";
import { LinkedInIcon } from "@/components/os/BrandIcons";
import { OWNER_CONFIG } from "@/data/portfolio";

export function ContactApp() {
  const showLinkedIn = Boolean(OWNER_CONFIG.linkedinUrl) && !OWNER_CONFIG.linkedinIsPlaceholder;

  return (
    <div className="flex h-full flex-col justify-center overflow-y-auto bg-gradient-to-b from-[#fffaf6]/60 via-[#fdf2f8]/60 to-[#f4ecfc]/60 p-6 text-[#2e2240] md:p-10">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-7">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-2"
        >
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#a56690] uppercase">
            Say hello ✦
          </p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#2e2240]">
            Let&apos;s Connect
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#6b5a84]">
            Feel free to reach out for opportunities, collaborations, or a conversation about
            software development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <motion.a
            href={`mailto:${OWNER_CONFIG.email}`}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.16 }}
            className="group flex items-center justify-between gap-3 rounded-3xl border border-white/95 bg-white/82 p-4 shadow-[0_12px_28px_-16px_rgba(88,60,128,0.2)] transition-colors hover:border-[#f4bdd5] sm:col-span-2"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#fde0ed] to-[#fcebd7] text-[#a45075] shadow-sm">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#8b78a5]">Email</p>
                <p className="truncate text-sm font-semibold text-[#2e2240]">{OWNER_CONFIG.email}</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9c8ab5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#b45d84]" />
          </motion.a>

          <motion.a
            href={OWNER_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.16 }}
            className="group flex items-center justify-between gap-3 rounded-3xl border border-white/95 bg-white/82 p-4 shadow-[0_12px_28px_-16px_rgba(88,60,128,0.2)] transition-colors hover:border-[#d7c2fa]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#e7dafc] to-[#f8e2ef] text-[#6a4db3] shadow-sm">
                <Code2 className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#8b78a5]">GitHub</p>
                <p className="truncate text-sm font-semibold text-[#2e2240]">
                  @{OWNER_CONFIG.handle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9c8ab5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7c5dc7]" />
          </motion.a>

          {showLinkedIn && (
            <motion.a
              href={OWNER_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.16 }}
              className="group flex items-center justify-between gap-3 rounded-3xl border border-white/95 bg-white/82 p-4 shadow-[0_12px_28px_-16px_rgba(88,60,128,0.2)] transition-colors hover:border-[#c8def8]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#e1eefa] to-[#ece2fc] text-[#456ea1] shadow-sm">
                  <LinkedInIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#8b78a5]">LinkedIn</p>
                  <p className="truncate text-sm font-semibold text-[#2e2240]">Profile</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9c8ab5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#456ea1]" />
            </motion.a>
          )}
        </div>

        <div className="flex items-center gap-2.5 border-t border-[#eadff5] pt-5 text-xs font-medium text-[#7c6a96]">
          <MapPin className="h-4 w-4 text-[#d886a9]" />
          <span>{OWNER_CONFIG.location}</span>
        </div>
      </div>
    </div>
  );
}
