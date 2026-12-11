import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import {
  AnimatedExternalLink,
  AnimatedEye,
  AnimatedGithub,
} from "@/components/ui/AnimatedIcons";
import {
  PROJECT_FILTERS,
  ProjectFilter,
  ProjectItem,
  PROJECTS,
} from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";

interface ProjectCardItemProps {
  project: ProjectItem;
  activeSkillTag: string | null;
  onSelectSkillTag: (tag: string) => void;
  onOpenModal: (project: ProjectItem, imageIdx: number) => void;
}

const ProjectCardItem: React.FC<ProjectCardItemProps> = ({
  project,
  activeSkillTag,
  onSelectSkillTag,
  onOpenModal,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const totalImages = project.images.length;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % totalImages);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28 }}
      className="group rounded-3xl glass-surface glass-card-hover overflow-hidden flex flex-col"
    >
      {/* Browser Top Frame */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/60">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.deploymentLink && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          )}
          {totalImages > 1 && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-200/80 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
              <Images className="h-3 w-3" />
              {slideIdx + 1}/{totalImages}
            </span>
          )}
        </div>
      </div>

      {/* Screenshot Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
        <button
          type="button"
          onClick={() => onOpenModal(project, slideIdx)}
          aria-label={`Open ${project.title} case study and screenshot gallery`}
          className="block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
        >
          <img
            src={project.images[slideIdx]}
            alt={`${project.title} preview ${slideIdx + 1}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Subtle Hover Lightbox Prompt */}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 text-slate-900 px-3 py-1.5 text-xs font-semibold shadow-lg">
              <AnimatedEye className="h-3.5 w-3.5 text-cyan-600" />
              <span>Case Study & Lightbox</span>
            </span>
          </span>
        </button>

        {/* Inline Quick Carousel Arrows */}
        {totalImages > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${project.title} screenshot`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/15 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${project.title} screenshot`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/15 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            {project.subtitle}
          </p>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* Clickable Tech Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.skills.map((skill) => {
              const isTagActive = activeSkillTag === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onSelectSkillTag(skill)}
                  title={`Filter projects using ${skill}`}
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                    isTagActive
                      ? "bg-cyan-500 text-white"
                      : "bg-slate-100 dark:bg-slate-800/85 border border-slate-200/70 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenModal(project, slideIdx)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-cyan-500/10 hover:text-cyan-700 dark:hover:text-cyan-300 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors"
          >
            <AnimatedEye className="h-3.5 w-3.5" />
            <span>Details & Gallery</span>
          </button>

          <div className="flex items-center gap-2">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/70 hover:border-cyan-500/50 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <AnimatedGithub className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>

            {project.deploymentLink && (
              <a
                href={project.deploymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-cyan-500/20 transition-all"
              >
                <AnimatedExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsShowcase: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [activeSkillTag, setActiveSkillTag] = useState<string | null>(null);
  const [modalState, setModalState] = useState<{
    project: ProjectItem | null;
    imageIndex: number;
  }>({ project: null, imageIndex: 0 });

  const filterCounts = useMemo(() => {
    return {
      All: PROJECTS.length,
      "Full-Stack": PROJECTS.filter((p) => p.category === "Full-Stack").length,
      Frontend: PROJECTS.filter((p) => p.category === "Frontend").length,
      "Real-Time": PROJECTS.filter((p) => p.category === "Real-Time").length,
      "Live Demo": PROJECTS.filter((p) => Boolean(p.deploymentLink)).length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeFilter === "All"
          ? true
          : activeFilter === "Live Demo"
          ? Boolean(project.deploymentLink)
          : project.category === activeFilter;

      const matchesSkill = activeSkillTag
        ? project.skills.includes(activeSkillTag)
        : true;

      return matchesCategory && matchesSkill;
    });
  }, [activeFilter, activeSkillTag]);

  const handleToggleSkillTag = (tag: string) => {
    setActiveSkillTag((prev) => (prev === tag ? null : tag));
  };

  return (
    <section id="projects" className="py-16 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
              03 // Featured Projects & Case Studies
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Selected full-stack, frontend & real-time builds.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Filter by architecture category or click any project to inspect
              its architectural breakdown and high-resolution screenshot
              gallery.
            </p>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "glass-surface text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-md shadow-cyan-500/20 -z-10"
                    />
                  )}
                  <span>{filter}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {filterCounts[filter]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Filter Banner */}
        <AnimatePresence>
          {activeSkillTag && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-6 flex items-center gap-2"
            >
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Filtered by technology:
              </span>
              <button
                type="button"
                onClick={() => setActiveSkillTag(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/25 transition-colors"
              >
                <span>{activeSkillTag}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCardItem
                  key={project.id}
                  project={project}
                  activeSkillTag={activeSkillTag}
                  onSelectSkillTag={handleToggleSkillTag}
                  onOpenModal={(proj, imgIdx) =>
                    setModalState({ project: proj, imageIndex: imgIdx })
                  }
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-3xl glass-surface p-10 text-center">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              No projects match both filters.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Reset your active filters to view all builds.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setActiveSkillTag(null);
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Case-Study & Lightbox Modal */}
      <ProjectModal
        project={modalState.project}
        initialImageIndex={modalState.imageIndex}
        onClose={() => setModalState({ project: null, imageIndex: 0 })}
      />
    </section>
  );
};

export default ProjectsShowcase;
