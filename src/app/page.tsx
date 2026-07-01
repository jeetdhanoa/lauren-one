"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LinOrb } from "@/components/brand/logo";
import { ArrowRight, Brain, Network, Users } from "lucide-react";

const pillars = [
  { icon: Users, k: "One Company", v: "Every employee contributes" },
  { icon: Network, k: "One Customer", v: "One shared source of truth" },
  { icon: Brain, k: "One Growth Engine", v: "Smarter every single day" },
];

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-base">
      {/* Ambient background */}
      <div className="aurora-bg" />
      <div className="dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="grain absolute inset-0" />

      {/* Top bar */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6"
      >
        <div className="flex items-center gap-2.5">
          <LinOrb size={24} />
          <span className="text-[14px] font-semibold tracking-tight text-ink">
            Lauren <span className="text-gradient-lin">ONE</span>
          </span>
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-3">
          Lauren Intelligence Network
        </span>
      </motion.header>

      {/* Hero */}
      <main className="relative z-10 flex min-h-[calc(100vh-180px)] flex-col items-center justify-center px-6 text-center">
        {/* Orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-10"
        >
          <div className="absolute inset-0 -z-10 animate-[pulse-soft_4s_ease-in-out_infinite] rounded-full bg-lin/30 blur-3xl" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <LinOrb size={88} />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-medium tracking-tight text-ink-2">
            <span className="size-1.5 rounded-full bg-lin shadow-[0_0_8px_rgba(124,108,255,0.9)]" />
            Powered by LIN · Lauren Intelligence Network
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 text-[48px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-[88px]"
        >
          <span className="text-gradient">Lauren</span>{" "}
          <span className="text-gradient-lin">ONE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-xl text-[16px] font-light leading-relaxed text-ink-2 sm:text-[19px]"
        >
          The AI Operating System for Lauren Group — the second brain where
          knowledge is shared, never lost, and compounds every single day.
        </motion.p>

        {/* Three ones */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          {pillars.map((p) => (
            <div
              key={p.k}
              className="group flex items-center gap-2.5 rounded-xl border border-line bg-white/[0.02] px-4 py-2.5 backdrop-blur-sm transition-colors hover:border-line-strong"
            >
              <p.icon size={15} className="text-lin-bright" strokeWidth={2} />
              <span className="text-[13px] font-medium tracking-tight text-ink">{p.k}</span>
              <span className="hidden text-[12px] text-ink-3 sm:inline">· {p.v}</span>
            </div>
          ))}
        </motion.div>

        {/* Enter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.76, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <Link href="/home" className="group relative inline-flex">
            <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-lin to-cyan opacity-50 blur-lg transition-opacity duration-300 group-hover:opacity-90" />
            <span className="relative inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-lin to-lin-deep px-8 py-4 text-[15px] font-semibold tracking-tight text-white shadow-[0_10px_40px_-10px_rgba(124,108,255,0.7)] transition-transform duration-200 active:scale-[0.98]">
              Enter Lauren ONE
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </motion.div>
      </main>

      {/* Footer strip */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 mx-auto flex max-w-3xl items-center justify-center gap-6 px-6 pb-10 text-center sm:gap-8"
      >
        {[
          ["1,284", "insights shared today"],
          ["96 hrs", "reclaimed this week"],
          ["100%", "knowledge retained"],
        ].map(([v, l]) => (
          <div key={l} className="flex flex-col">
            <span className="tnum text-[20px] font-semibold tracking-tight text-gradient">{v}</span>
            <span className="text-[11px] text-ink-3">{l}</span>
          </div>
        ))}
      </motion.footer>
    </div>
  );
}
