import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  AnimatedCpu,
  AnimatedDatabase,
  AnimatedLayers,
  AnimatedRadio,
  AnimatedTrophy,
} from "@/components/ui/AnimatedIcons";

const ARCHITECTURE_LAYERS = [
  "UI Primitives & Design Systems",
  "Typed Hooks & Vue Composables",
  "Client & Server State Cache",
  "REST & WebSocket Service Layer",
];

const AboutBento: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            01 // About & Engineering Philosophy
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Clean architecture meets responsive, production-grade UI.
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            I bridge modern frontend craftsmanship with full-stack engineering
            discipline—designing modular systems that stay maintainable as
            features and teams scale.
          </p>
        </div>

        {/* 4-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Card 1: Modular Frontend Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 rounded-3xl glass-surface glass-card-hover p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div
                data-icon-trigger
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 mb-5 hover:scale-110 hover:bg-cyan-500/25 transition-all cursor-pointer"
              >
                <AnimatedLayers className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Feature-Based & Scalable Frontend Systems
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
                Leading frontend restructuring and performance optimization for
                enterprise products like{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Rox Custody at Dafa
                </span>{" "}
                using{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Vue 3, TypeScript, and PrimeVue
                </span>
                , alongside shipping production{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Next.js & React
                </span>{" "}
                platforms—eliminating memory leaks, decoupling domain modules,
                and streamlining real-time data flows.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800/80">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Layered Application Flow
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {ARCHITECTURE_LAYERS.map((layer, idx) => (
                  <React.Fragment key={layer}>
                    <span className="rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200">
                      {layer}
                    </span>
                    {idx < ARCHITECTURE_LAYERS.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-cyan-500 shrink-0 hidden sm:inline" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2: State Management & Type-Safe Data */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-5 rounded-3xl glass-surface glass-card-hover p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div
                data-icon-trigger
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 mb-5 hover:scale-110 hover:bg-indigo-500/25 transition-all cursor-pointer"
              >
                <AnimatedDatabase className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Modern State & Server Caching
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
                Clean separation between client UI state and asynchronous server
                state using{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Redux Toolkit, RTK Query, Pinia, and TanStack Query
                </span>
                —paired with schema-validated forms via{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  React Hook Form & Zod
                </span>
                .
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {[
                "Redux Toolkit",
                "RTK Query",
                "TanStack Query",
                "Pinia",
                "React Hook Form",
                "Zod",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Real-Time & Full-Stack Synergy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="md:col-span-5 rounded-3xl glass-surface glass-card-hover p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div
                data-icon-trigger
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 mb-5 hover:scale-110 hover:bg-emerald-500/25 transition-all cursor-pointer"
              >
                <AnimatedRadio className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Real-Time & Full-Stack Collaboration
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
                Hands-on experience delivering bidirectional live dashboards,
                multi-user chat, and peer-to-peer classrooms with{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  WebSockets, Socket.io, and WebRTC
                </span>
                , backed by{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Node.js, Express.js, MongoDB, and MySQL
                </span>
                .
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {[
                "WebSockets",
                "Socket.io",
                "WebRTC",
                "Node.js",
                "Express.js",
                "MongoDB",
                "MySQL",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Competitive Programming & CS Foundation */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="md:col-span-7 rounded-3xl glass-surface glass-card-hover p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div
                  data-icon-trigger
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:scale-110 hover:bg-amber-500/25 transition-all cursor-pointer"
                >
                  <AnimatedTrophy className="h-5 w-5" />
                </div>
                <div
                  data-icon-trigger
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400 hover:scale-110 hover:bg-sky-500/25 transition-all cursor-pointer"
                >
                  <AnimatedCpu className="h-5 w-5" />
                </div>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                800+ Problems Solved & Strong CS Foundation
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
                Solved over{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  800 algorithmic problems
                </span>{" "}
                across{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Codeforces & LeetCode
                </span>
                , competed in{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  ECPC 2022
                </span>
                , and earned a{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  B.Sc. in Computer Science from Assiut University (GPA: 3.06/4.0)
                </span>
                —bringing sharp memory/runtime awareness and rapid debugging to
                complex frontend systems.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-200/70 dark:border-slate-800/80">
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 px-3.5 py-2.5">
                <p className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400 font-semibold">
                  Dafa · Cairo
                </p>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200 mt-0.5">
                  Rox Custody (Vue 3 · TS)
                </p>
              </div>
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 px-3.5 py-2.5">
                <p className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                  24 Smart Tech
                </p>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200 mt-0.5">
                  Next.js & React Platforms
                </p>
              </div>
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 px-3.5 py-2.5">
                <p className="font-mono text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                  800+ Solved
                </p>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200 mt-0.5">
                  Codeforces · LeetCode · ECPC
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutBento;
