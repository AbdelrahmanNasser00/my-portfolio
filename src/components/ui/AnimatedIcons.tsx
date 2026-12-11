import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export interface AnimatedIconProps {
  className?: string;
}

/**
 * Detects pointer hover on the nearest interactive parent (`button`, `a`, or `[data-icon-trigger]`),
 * falling back to the `<svg>` element itself so icons animate reliably whether hovered directly
 * or via their enclosing button/badge.
 */
function useIconHover() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;

    const target =
      el.closest("button, a, [data-icon-trigger]") ?? (el as Element);

    const handleEnter = () => setHovered(true);
    const handleLeave = () => setHovered(false);

    target.addEventListener("pointerenter", handleEnter);
    target.addEventListener("pointerleave", handleLeave);

    return () => {
      target.removeEventListener("pointerenter", handleEnter);
      target.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return { svgRef, hovered };
}

const baseSvgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* 1. Sparkles — rotating primary star + twinkling mini stars */
export const AnimatedSparkles: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <motion.path
        d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
        style={{ transformOrigin: "12px 12px" }}
        animate={
          hovered
            ? { rotate: [0, 22, -10, 0], scale: [1, 1.16, 1.05, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.55, ease: "easeInOut" }}
      />
      <motion.path
        d="M20 3v4M22 5h-4"
        style={{ transformOrigin: "20px 5px" }}
        animate={
          hovered ? { scale: [1, 1.4, 0.85, 1.15], rotate: [0, 45, 0] } : { scale: 1, rotate: 0 }
        }
        transition={{ duration: 0.45 }}
      />
      <motion.path
        d="M4 17v2M5 18H3"
        style={{ transformOrigin: "4px 18px" }}
        animate={hovered ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={{ duration: 0.4, delay: 0.08 }}
      />
    </svg>
  );
};

/* 2. FileText — page lifts + lines draw across */
export const AnimatedFileText: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={hovered ? { y: -1.5 } : { y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 18 }}
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <motion.path
        d="M10 9H8"
        animate={hovered ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.path
        d="M16 13H8"
        animate={hovered ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={{ duration: 0.35, delay: 0.06 }}
      />
      <motion.path
        d="M16 17H8"
        animate={hovered ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={{ duration: 0.35, delay: 0.12 }}
      />
    </motion.svg>
  );
};

/* 3. FolderGit2 — folder tilts + git nodes pop */
export const AnimatedFolderGit: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={hovered ? { rotate: [0, -6, 3, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.45 }}
    >
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" />
      <motion.circle
        cx="13"
        cy="12"
        r="2"
        animate={hovered ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.35 }}
      />
      <path d="M18 19c-2.8 0-5-2.2-5-5v8" />
      <motion.circle
        cx="20"
        cy="19"
        r="2"
        animate={hovered ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={{ duration: 0.35, delay: 0.1 }}
      />
    </motion.svg>
  );
};

/* 4. ArrowUpRight — diagonal launch */
export const AnimatedArrowUpRight: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <motion.g
        animate={hovered ? { x: [0, 3, 2], y: [0, -3, -2] } : { x: 0, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </motion.g>
    </svg>
  );
};

/* 5. ExternalLink — box steady while arrow launches diagonally */
export const AnimatedExternalLink: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <motion.g
        animate={hovered ? { x: 2.2, y: -2.2 } : { x: 0, y: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
      >
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
      </motion.g>
    </svg>
  );
};

/* 6. Copy — front sheet slides diagonally off the back sheet */
export const AnimatedCopy: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <motion.rect
        width="14"
        height="14"
        x="8"
        y="8"
        rx="2"
        ry="2"
        animate={hovered ? { x: 1.5, y: 1.5 } : { x: 0, y: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 18 }}
      />
    </svg>
  );
};

/* 7. Github — playful Octocat wave & bounce */
export const AnimatedGithub: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { rotate: [0, -12, 12, -6, 4, 0], y: [0, -2, 0] }
          : { rotate: 0, y: 0 }
      }
      transition={{ duration: 0.55, ease: "easeInOut" }}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <motion.path
        d="M9 18c-4.51 2-5-2-7-2"
        animate={hovered ? { rotate: [0, 14, -10, 0] } : { rotate: 0 }}
        style={{ transformOrigin: "9px 18px" }}
        transition={{ duration: 0.5 }}
      />
    </motion.svg>
  );
};

/* 8. Linkedin — crisp spring pop */
export const AnimatedLinkedin: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { scale: [1, 1.2, 1.08], y: [0, -2, -1] }
          : { scale: 1, y: 0 }
      }
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </motion.svg>
  );
};

/* 9. MessageCircle (WhatsApp) — elastic chat bubble wiggle */
export const AnimatedMessageCircle: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? {
              scale: [1, 1.18, 0.96, 1.06, 1],
              rotate: [0, -14, 12, -5, 0],
            }
          : { scale: 1, rotate: 0 }
      }
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </motion.svg>
  );
};

/* 10. Facebook — spring bounce & tilt */
export const AnimatedFacebook: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { y: [0, -2.5, 0], scale: [1, 1.16, 1.06], rotate: [0, -6, 4, 0] }
          : { y: 0, scale: 1, rotate: 0 }
      }
      transition={{ duration: 0.45 }}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </motion.svg>
  );
};

/* 11. MapPin — realistic pin drop double-bounce */
export const AnimatedMapPin: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={hovered ? { y: [0, -5, 0, -2, 0] } : { y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <motion.circle
        cx="12"
        cy="10"
        r="3"
        animate={hovered ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.4 }}
      />
    </motion.svg>
  );
};

/* 12. Briefcase — handle & case spring lift */
export const AnimatedBriefcase: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { y: [0, -2.5, -1], rotate: [0, -5, 5, 0] }
          : { y: 0, rotate: 0 }
      }
      transition={{ duration: 0.45 }}
    >
      <motion.path
        d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
        animate={hovered ? { y: -1 } : { y: 0 }}
        transition={{ duration: 0.25 }}
      />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </motion.svg>
  );
};

/* 13. Layers — 3D vertical stack expansion */
export const AnimatedLayers: React.FC<AnimatedIconProps> = ({
  className = "h-5 w-5",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <motion.path
        d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"
        animate={hovered ? { y: -2.4 } : { y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 16 }}
      />
      <motion.path
        d="m22 12.5-8.97 4.08a2 2 0 0 1-1.66 0L2 12.5"
        animate={hovered ? { scale: 1.04 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 16 }}
      />
      <motion.path
        d="m22 17.5-8.97 4.08a2 2 0 0 1-1.66 0L2 17.5"
        animate={hovered ? { y: 2.2 } : { y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 16 }}
      />
    </svg>
  );
};

/* 14. Database — staggered data-slice pulse */
export const AnimatedDatabase: React.FC<AnimatedIconProps> = ({
  className = "h-5 w-5",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={hovered ? { scale: 1.08, y: -1.5 } : { scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
    >
      <motion.ellipse
        cx="12"
        cy="5"
        rx="9"
        ry="3"
        animate={hovered ? { ry: [3, 3.6, 3] } : { ry: 3 }}
        transition={{ duration: 0.45 }}
      />
      <motion.path
        d="M3 5V19A9 3 0 0 0 21 19V5"
        animate={hovered ? { opacity: [1, 0.75, 1] } : { opacity: 1 }}
        transition={{ duration: 0.45 }}
      />
      <motion.path
        d="M3 12A9 3 0 0 0 21 12"
        animate={hovered ? { y: [0, -1.5, 1, 0] } : { y: 0 }}
        transition={{ duration: 0.5 }}
      />
    </motion.svg>
  );
};

/* 15. Radio — rippling live signal waves */
export const AnimatedRadio: React.FC<AnimatedIconProps> = ({
  className = "h-5 w-5",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="2"
        animate={hovered ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={{ duration: 0.45 }}
      />
      <motion.path
        d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49"
        style={{ transformOrigin: "12px 12px" }}
        animate={
          hovered
            ? { scale: [0.9, 1.12, 1], opacity: [0.4, 1, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.45, delay: 0.05 }}
      />
      <motion.path
        d="M19.07 4.93a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"
        style={{ transformOrigin: "12px 12px" }}
        animate={
          hovered
            ? { scale: [0.88, 1.14, 1], opacity: [0.2, 1, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.55, delay: 0.14 }}
      />
    </svg>
  );
};

/* 16. Trophy — celebratory lift & gleam tilt */
export const AnimatedTrophy: React.FC<AnimatedIconProps> = ({
  className = "h-5 w-5",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <motion.g
        style={{ transformOrigin: "12px 12px" }}
        animate={
          hovered
            ? { y: [0, -3, -1], rotate: [0, -10, 10, -4, 0], scale: [1, 1.1, 1.04] }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.55, ease: "easeInOut" }}
      >
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </motion.g>
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    </svg>
  );
};

/* 17. Cpu — core 90deg rotation + pin pulse */
export const AnimatedCpu: React.FC<AnimatedIconProps> = ({
  className = "h-5 w-5",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={hovered ? { scale: 1.1 } : { scale: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
    >
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <motion.rect
        width="6"
        height="6"
        x="9"
        y="9"
        rx="1"
        style={{ transformOrigin: "12px 12px" }}
        animate={hovered ? { rotate: 90, scale: 1.15 } : { rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
      />
      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
    </motion.svg>
  );
};

/* 18. Code2 — brackets expand outward & slash tilts */
export const AnimatedCode2: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <svg ref={svgRef} {...baseSvgProps} className={className}>
      <motion.path
        d="m18 16 4-4-4-4"
        animate={hovered ? { x: 1.8 } : { x: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 16 }}
      />
      <motion.path
        d="m6 8-4 4 4 4"
        animate={hovered ? { x: -1.8 } : { x: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 16 }}
      />
      <motion.path
        d="m14.5 4-5 16"
        style={{ transformOrigin: "12px 12px" }}
        animate={hovered ? { rotate: 10 } : { rotate: 0 }}
        transition={{ type: "spring", stiffness: 340, damping: 16 }}
      />
    </svg>
  );
};

/* 19. GraduationCap — mortarboard toss & tassel swing */
export const AnimatedGraduationCap: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { y: [0, -3.5, -1], rotate: [0, -8, 4, 0] }
          : { y: 0, rotate: 0 }
      }
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <motion.path
        d="M22 10v6"
        style={{ transformOrigin: "22px 10px" }}
        animate={hovered ? { rotate: [0, 18, -12, 0] } : { rotate: 0 }}
        transition={{ duration: 0.55 }}
      />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </motion.svg>
  );
};

/* 20. Calendar — subtle bounce & ring pop */
export const AnimatedCalendar: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={hovered ? { scale: 1.12, y: -1 } : { scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 18 }}
    >
      <path d="M8 2v4M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </motion.svg>
  );
};

/* 21. Eye — smooth blink & pupil focus */
export const AnimatedEye: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      style={{ transformOrigin: "12px 12px" }}
      animate={hovered ? { scaleY: [1, 0.2, 1.05, 1] } : { scaleY: 1 }}
      transition={{ duration: 0.38, ease: "easeInOut" }}
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        animate={hovered ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={{ duration: 0.38 }}
      />
    </motion.svg>
  );
};

/* 22. Mail — envelope lift & flap pulse */
export const AnimatedMail: React.FC<AnimatedIconProps> = ({
  className = "h-5 w-5",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { y: [0, -2.5, -1], scale: [1, 1.1, 1.05] }
          : { y: 0, scale: 1 }
      }
      transition={{ duration: 0.4 }}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.path
        d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
        animate={hovered ? { y: [0, 1.2, 0] } : { y: 0 }}
        transition={{ duration: 0.38 }}
      />
    </motion.svg>
  );
};

/* 23. Phone — classic incoming-call ring shake */
export const AnimatedPhone: React.FC<AnimatedIconProps> = ({
  className = "h-5 w-5",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      style={{ transformOrigin: "12px 12px" }}
      animate={
        hovered
          ? { rotate: [0, -16, 16, -14, 14, -7, 7, 0], scale: [1, 1.1, 1] }
          : { rotate: 0, scale: 1 }
      }
      transition={{ duration: 0.55, ease: "easeInOut" }}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </motion.svg>
  );
};

/* 24. Send — paper airplane glides up-right */
export const AnimatedSend: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { x: [0, 3.5, 2], y: [0, -3.5, -2], rotate: [0, 8, 4] }
          : { x: 0, y: 0, rotate: 0 }
      }
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
      <path d="m21.854 2.147-10.94 10.939" />
    </motion.svg>
  );
};

/* 25. ArrowUp — launches upward */
export const AnimatedArrowUp: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={hovered ? { y: [0, -3.5, -1.5] } : { y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </motion.svg>
  );
};

/* 26. Sun — rotating solar rays on hover */
export const AnimatedSun: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered ? { rotate: 60, scale: 1.14 } : { rotate: 0, scale: 1 }
      }
      transition={{ type: "spring", stiffness: 260, damping: 16 }}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </motion.svg>
  );
};

/* 27. Moon — pendulum crescent rock on hover */
export const AnimatedMoon: React.FC<AnimatedIconProps> = ({
  className = "h-4 w-4",
}) => {
  const { svgRef, hovered } = useIconHover();
  return (
    <motion.svg
      ref={svgRef}
      {...baseSvgProps}
      className={className}
      animate={
        hovered
          ? { rotate: [0, -18, 12, -5, 0], scale: [1, 1.14, 1.06] }
          : { rotate: 0, scale: 1 }
      }
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </motion.svg>
  );
};
