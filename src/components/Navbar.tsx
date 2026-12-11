import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import {
  AnimatedFileText,
  AnimatedGithub,
  AnimatedLinkedin,
  AnimatedMoon,
  AnimatedSparkles,
  AnimatedSun,
} from "@/components/ui/AnimatedIcons";
import { NAV_LINKS, PROFILE } from "@/data/portfolioData";
import { Theme } from "@/hooks/useTheme";

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contact");
        return;
      }

      const scrollCenter = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollCenter) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500"
      />

      <header className="fixed top-3 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div
          className={`mx-auto max-w-6xl pointer-events-auto rounded-2xl transition-all duration-300 ${
            scrolled
              ? "glass-surface shadow-lg shadow-slate-900/5 dark:shadow-black/30 py-2.5 px-4 sm:px-5"
              : "bg-white/65 dark:bg-slate-900/45 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/60 py-3 px-4 sm:px-5"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={() => handleNavClick("home")}
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white font-display font-bold text-sm shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                AA
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-slate-100 leading-none">
                  {PROFILE.firstName}
                  <span className="text-cyan-600 dark:text-cyan-400 font-mono">
                    .dev
                  </span>
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hidden sm:block mt-0.5">
                  Frontend Engineer
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/50 p-1 border border-slate-200/60 dark:border-slate-700/50"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => handleNavClick(link.id)}
                    className={`relative px-3.5 py-1.5 text-xs font-semibold tracking-wide rounded-lg transition-colors ${
                      isActive
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-lg bg-white dark:bg-slate-700/90 shadow-sm border border-slate-200/80 dark:border-slate-600/60 -z-10"
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
                }
                title={
                  theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
                }
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === "dark" ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.18 }}
                    >
                      <AnimatedSun className="h-4 w-4 text-amber-400" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.18 }}
                    >
                      <AnimatedMoon className="h-4 w-4 text-indigo-600" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <a
                href={PROFILE.cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100/70 dark:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
              >
                <AnimatedFileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                onClick={() => handleNavClick("contact")}
                className="hidden md:inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-cyan-500/20 transition-all"
              >
                <AnimatedSparkles className="h-3.5 w-3.5" />
                <span>Let's Talk</span>
              </a>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="pt-3 mt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={() => handleNavClick(link.id)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-semibold"
                            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                        )}
                      </a>
                    );
                  })}

                  <div className="mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <a
                        href={PROFILE.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                      >
                        <AnimatedGithub className="h-4 w-4" />
                      </a>
                      <a
                        href={PROFILE.linkedinHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                      >
                        <AnimatedLinkedin className="h-4 w-4" />
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={PROFILE.cvHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <AnimatedFileText className="h-3.5 w-3.5" />
                        <span>Download CV</span>
                      </a>
                      <a
                        href="#contact"
                        onClick={() => handleNavClick("contact")}
                        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold"
                      >
                        <span>Contact</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
};

export default Navbar;
