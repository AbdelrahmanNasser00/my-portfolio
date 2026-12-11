import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import {
  AnimatedArrowUpRight,
  AnimatedBriefcase,
  AnimatedCopy,
  AnimatedFileText,
  AnimatedFolderGit,
  AnimatedGithub,
  AnimatedLinkedin,
  AnimatedMapPin,
  AnimatedMessageCircle,
} from "@/components/ui/AnimatedIcons";
import { HERO_STATS, PROFILE } from "@/data/portfolioData";

const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Ambient Background Grid & Glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-cyan-500/15 dark:bg-cyan-500/15 blur-3xl animate-pulse-slow" />
      <div className="pointer-events-none absolute top-20 right-1/4 h-80 w-80 rounded-full bg-indigo-500/15 dark:bg-indigo-500/15 blur-3xl animate-pulse-slow" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            {/* Eyebrow & Main Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm font-medium tracking-wider uppercase text-cyan-700 dark:text-cyan-400">
                Hi, I'm {PROFILE.name}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Engineering fast, scalable &{" "}
                <span className="text-gradient-brand">
                  real-time web experiences.
                </span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-2xl">
              Frontend Engineer at{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                Dafa (Cairo)
              </span>{" "}
              — previously at{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                Twenty Four Smart Technologies
              </span>{" "}
              — crafting high-performance interfaces with{" "}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Vue 3, React, Next.js, TypeScript, and PrimeVue
              </span>
              , backed by 800+ solved algorithmic problems.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5"
              >
                <AnimatedFolderGit className="h-4 w-4" />
                <span>Explore Projects</span>
              </a>

              <a
                href={PROFILE.cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass-surface glass-card-hover px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                <AnimatedFileText className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Download CV</span>
                <AnimatedArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/70 hover:border-cyan-500/40 px-4 py-3 text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Email Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <AnimatedCopy className="h-4 w-4 text-slate-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social & Location Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 px-3 py-2 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium"
                >
                  <AnimatedGithub className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 px-3 py-2 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium"
                >
                  <AnimatedLinkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Chat"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 px-3 py-2 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium"
                >
                  <AnimatedMessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <span className="hidden sm:inline-block h-4 w-px bg-slate-300 dark:bg-slate-800" />

              <div
                data-icon-trigger
                className="inline-flex items-center gap-1.5 font-mono cursor-default"
              >
                <AnimatedMapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Architectural Profile Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              {/* Outer Decorative Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500/25 via-sky-500/15 to-indigo-500/25 blur-xl" />

              <div className="relative rounded-3xl glass-surface p-5 sm:p-6 overflow-hidden">
                {/* Card Window Header */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    engineer.profile.ts
                  </span>
                </div>

                {/* Profile Avatar with Orbital Ring */}
                <div className="relative flex flex-col items-center">
                  <div className="relative">
                    <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-500 via-sky-400 to-indigo-600 opacity-75 blur-sm" />
                    <div className="relative h-44 w-44 sm:h-48 sm:w-48 rounded-full p-1 bg-gradient-to-tr from-cyan-500 via-sky-400 to-indigo-600">
                      <img
                        src={PROFILE.avatar}
                        alt={PROFILE.name}
                        className="h-full w-full rounded-full object-cover bg-slate-900"
                      />
                    </div>

                    {/* Floating Stack Pill Top-Right */}
                    <span className="absolute -top-1 -right-4 rounded-xl glass-surface px-2.5 py-1 text-[11px] font-mono font-semibold text-cyan-700 dark:text-cyan-300 shadow-md animate-float">
                      Vue 3 · PrimeVue
                    </span>

                    {/* Floating Stack Pill Bottom-Left */}
                    <span
                      style={{ animationDelay: "1.5s" }}
                      className="absolute -bottom-1 -left-4 rounded-xl glass-surface px-2.5 py-1 text-[11px] font-mono font-semibold text-indigo-700 dark:text-indigo-300 shadow-md animate-float"
                    >
                      React · Next.js · TS
                    </span>
                  </div>

                  {/* Role & Current Company Spotlight */}
                  <div
                    data-icon-trigger
                    className="mt-6 w-full rounded-2xl bg-slate-100/80 dark:bg-slate-800/55 border border-slate-200/80 dark:border-slate-700/60 hover:border-cyan-500/40 transition-colors p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                        <AnimatedBriefcase className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 font-semibold">
                            Current Role
                          </p>
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-mono font-medium text-emerald-700 dark:text-emerald-300">
                            Jan 2026 – Present
                          </span>
                        </div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5">
                          Frontend Engineer — Dafa
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                          Leading Rox Custody (Vue 3 · TypeScript · PrimeVue)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Career Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl glass-surface glass-card-hover p-4 sm:p-5"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
