import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SKILL_CATEGORIES,
  SKILLS,
  SkillCategory,
} from "@/data/portfolioData";

const TechStackSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>(
    "All"
  );

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: SKILLS.length };
    for (const cat of SKILL_CATEGORIES) {
      if (cat !== "All") {
        counts[cat] = SKILLS.filter((s) => s.category === cat).length;
      }
    }
    return counts;
  }, []);

  return (
    <section id="skills" className="py-16 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
              02 // Tech Stack & Ecosystem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Tools I use to ship production web software.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              From modern reactive UI frameworks and server-state caches to
              real-time WebRTC/WebSocket pipelines and Node.js APIs.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "glass-surface text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeSkillCategoryPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/20 -z-10"
                    />
                  )}
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Matrix */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.22 }}
                className="group relative rounded-2xl glass-surface glass-card-hover p-4 flex items-center gap-3.5"
              >
                {skill.featured && (
                  <span
                    title="Core daily stack"
                    className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-cyan-500"
                  />
                )}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/85 border border-slate-200/70 dark:border-slate-700/60 p-2 group-hover:scale-105 transition-transform">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    loading="lazy"
                    className={`h-full w-full object-contain ${
                      skill.invertInLight ? "invert dark:invert-0" : ""
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {skill.name}
                  </p>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {skill.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackSection;
