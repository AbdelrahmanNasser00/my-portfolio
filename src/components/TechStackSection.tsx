import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SKILL_CATEGORIES,
  SKILLS,
  SkillCategory,
  SkillItem,
} from "@/data/portfolioData";

const ORBITAL_SKILLS = new Set(["React", "Redux & RTK Query"]);
const REALTIME_SKILLS = new Set(["Socket.io / WebSockets", "WebRTC (P2P)"]);

const SkillCard: React.FC<{ skill: SkillItem }> = ({ skill }) => {
  const [hovered, setHovered] = useState(false);

  const isOrbital = ORBITAL_SKILLS.has(skill.name);
  const isRealtime = REALTIME_SKILLS.has(skill.name);

  const getIconAnimation = () => {
    if (!hovered) {
      return { rotate: 0, scale: 1, y: 0 };
    }
    if (isOrbital) {
      return {
        rotate: 180,
        scale: 1.2,
        y: -2,
      };
    }
    if (isRealtime) {
      return {
        scale: [1, 1.24, 1.12],
        rotate: [0, -12, 12, -5, 0],
        y: -2,
      };
    }
    return {
      y: [0, -5, -2],
      scale: [1, 1.22, 1.12],
      rotate: [0, -10, 10, -4, 0],
    };
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="group relative rounded-2xl glass-surface glass-card-hover p-4 flex items-center gap-3.5 overflow-hidden cursor-default"
    >
      {/* Subtle Radial Hover Glow */}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1.05 : 0.85 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute -left-4 -top-4 h-24 w-24 rounded-full bg-cyan-500/15 dark:bg-cyan-400/15 blur-xl"
      />

      {skill.featured && (
        <motion.span
          title="Core daily stack"
          animate={hovered ? { scale: [1, 1.6, 1.2] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
          className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-cyan-500"
        />
      )}

      {/* Icon Container */}
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/85 border border-slate-200/70 dark:border-slate-700/60 group-hover:border-cyan-500/50 dark:group-hover:border-cyan-400/50 p-2 transition-colors">
        {/* Expanding Ripple Ring on Hover for Real-Time / Orbital Icons */}
        {(isRealtime || isOrbital) && (
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={
              hovered
                ? { scale: [0.9, 1.45], opacity: [0.55, 0] }
                : { scale: 0.9, opacity: 0 }
            }
            transition={{
              duration: 0.75,
              repeat: hovered ? Number.POSITIVE_INFINITY : 0,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 rounded-xl border border-cyan-500/60 dark:border-cyan-400/60"
          />
        )}

        <motion.img
          src={skill.icon}
          alt={skill.name}
          loading="lazy"
          animate={getIconAnimation()}
          transition={
            isOrbital
              ? { type: "spring", stiffness: 220, damping: 16 }
              : { duration: 0.48, ease: "easeOut" }
          }
          className={`h-full w-full object-contain ${
            skill.invertInLight ? "invert dark:invert-0" : ""
          }`}
        />
      </div>

      <div className="relative min-w-0">
        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors truncate">
          {skill.name}
        </p>
        <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
          {skill.category}
        </p>
      </div>
    </motion.div>
  );
};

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
              Hover any technology to preview interactive stack motion—from
              reactive UI frameworks to real-time WebSocket & WebRTC pipelines.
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
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackSection;
