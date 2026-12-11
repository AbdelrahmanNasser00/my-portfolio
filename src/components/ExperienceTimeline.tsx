import React from "react";
import { motion } from "framer-motion";
import {
  AnimatedBriefcase,
  AnimatedCalendar,
  AnimatedCode2,
  AnimatedGraduationCap,
  AnimatedTrophy,
} from "@/components/ui/AnimatedIcons";
import { TIMELINE_ITEMS, TimelineType } from "@/data/portfolioData";

const TYPE_META: Record<
  TimelineType,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
    iconBgClass: string;
    ringClass: string;
  }
> = {
  experience: {
    label: "Work Experience",
    icon: AnimatedBriefcase,
    badgeClass:
      "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
    iconBgClass: "bg-cyan-500",
    ringClass: "ring-cyan-500/25",
  },
  training: {
    label: "Intensive Scholarship",
    icon: AnimatedCode2,
    badgeClass:
      "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
    iconBgClass: "bg-indigo-500",
    ringClass: "ring-indigo-500/25",
  },
  education: {
    label: "University Degree",
    icon: AnimatedGraduationCap,
    badgeClass:
      "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
    iconBgClass: "bg-sky-500",
    ringClass: "ring-sky-500/25",
  },
  achievement: {
    label: "Competitive Programming",
    icon: AnimatedTrophy,
    badgeClass:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    iconBgClass: "bg-amber-500",
    ringClass: "ring-amber-500/25",
  },
};

const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-16 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            04 // Experience & Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Career journey, engineering training & academic roots.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Progression from competitive programming and Computer Science
            fundamentals to shipping production web platforms.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500 via-indigo-500/60 to-slate-300 dark:to-slate-800" />

          <div className="space-y-6 sm:space-y-8">
            {TIMELINE_ITEMS.map((item, idx) => {
              const meta = TYPE_META[item.type];
              const Icon = meta.icon;

              return (
                <motion.div
                  key={`${item.title}-${item.date}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                  className="relative"
                >
                  {/* Node Indicator */}
                  <div
                    data-icon-trigger
                    className={`absolute -left-6 sm:-left-10 top-6 flex h-6 w-6 sm:h-10 sm:w-10 items-center justify-center rounded-full glass-surface ring-4 hover:scale-110 transition-transform cursor-pointer ${meta.ringClass}`}
                  >
                    <span
                      className={`hidden sm:flex h-7 w-7 items-center justify-center rounded-full text-white ${meta.iconBgClass}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className={`sm:hidden h-2.5 w-2.5 rounded-full ${meta.iconBgClass}`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`rounded-3xl glass-surface glass-card-hover p-5 sm:p-7 ${
                      item.current
                        ? "border-cyan-500/40 dark:border-cyan-400/35"
                        : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          data-icon-trigger
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold cursor-default ${meta.badgeClass}`}
                        >
                          <Icon className="h-3 w-3" />
                          {meta.label}
                        </span>

                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Current Role
                          </span>
                        )}
                      </div>

                      <div
                        data-icon-trigger
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400 cursor-default"
                      >
                        <AnimatedCalendar className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400 mt-0.5">
                      {item.organization}
                    </p>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-slate-100 dark:bg-slate-800/85 border border-slate-200/80 dark:border-slate-700/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
