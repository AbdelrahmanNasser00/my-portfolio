import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import {
  AnimatedExternalLink,
  AnimatedGithub,
  AnimatedLayers,
} from "@/components/ui/AnimatedIcons";
import { ProjectItem } from "@/data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  initialImageIndex?: number;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  initialImageIndex = 0,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(initialImageIndex);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  useEffect(() => {
    setCurrentIndex(initialImageIndex);
    setIsZoomed(false);
  }, [project, initialImageIndex]);

  const totalImages = project?.images.length ?? 0;

  const goNext = useCallback(() => {
    if (totalImages <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  const goPrev = useCallback(() => {
    if (totalImages <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, isZoomed, onClose, goNext, goPrev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key="project-modal-dialog"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col ${
              isZoomed ? "max-w-6xl max-h-[94vh]" : "max-w-4xl max-h-[90vh]"
            }`}
          >
            {/* Top Modal Bar */}
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-lg bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate"
                >
                  {project.title}
                </h3>
                {totalImages > 1 && (
                  <span className="hidden sm:inline-block font-mono text-xs text-slate-500 dark:text-slate-400">
                    ({currentIndex + 1} / {totalImages})
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? "Exit expanded view" : "Expand screenshot"}
                  title={isZoomed ? "Exit expanded view" : "Expand screenshot"}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  {isZoomed ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project modal"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/30 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto flex-1">
              {/* Screenshot Lightbox Stage */}
              <div className="relative bg-slate-950 flex items-center justify-center select-none">
                <div
                  className={`relative w-full flex items-center justify-center overflow-hidden ${
                    isZoomed ? "h-[68vh]" : "aspect-[16/9] max-h-[440px]"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={project.images[currentIndex]}
                      src={project.images[currentIndex]}
                      alt={`${project.title} screenshot ${currentIndex + 1}`}
                      initial={{ opacity: 0.3, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.2 }}
                      className="max-h-full max-w-full object-contain"
                    />
                  </AnimatePresence>
                </div>

                {/* Prev / Next Controls */}
                {totalImages > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 shadow-lg transition-transform hover:scale-105"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 shadow-lg transition-transform hover:scale-105"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip for Multi-Screenshot Projects */}
              {totalImages > 1 && (
                <div className="flex items-center gap-2 px-5 py-3 bg-slate-900/95 border-b border-slate-800 overflow-x-auto">
                  {project.images.map((img, idx) => {
                    const active = idx === currentIndex;
                    return (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`View screenshot ${idx + 1}`}
                        className={`relative h-12 w-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                          active
                            ? "border-cyan-400 ring-2 ring-cyan-400/30 opacity-100"
                            : "border-slate-700 opacity-55 hover:opacity-90"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${project.title} thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Case Study Details */}
              {!isZoomed && (
                <div className="p-5 sm:p-7 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-semibold">
                        {project.subtitle}
                      </p>
                      <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        {project.title}
                      </h4>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {project.deploymentLink && (
                        <a
                          href={project.deploymentLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition-all"
                        >
                          <AnimatedExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:border-cyan-500/50 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors"
                      >
                        <AnimatedGithub className="h-3.5 w-3.5" />
                        <span>View Source</span>
                      </a>
                    </div>
                  </div>

                  {/* Overview */}
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Engineering Highlights */}
                  <div
                    data-icon-trigger
                    className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <AnimatedLayers className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                      <h5 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        Architecture & Key Highlights
                      </h5>
                    </div>
                    <ul className="space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Used */}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                      Technologies & Libraries
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
