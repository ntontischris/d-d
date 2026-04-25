"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import dynamic from "next/dynamic"
import { ArrowUpRight } from "lucide-react"
import { MODULES } from "@/lib/copy"

const ModulesOrbit = dynamic(
  () => import("./modules-orbit").then((m) => m.ModulesOrbit),
  { ssr: false, loading: () => null }
)

// Mobile fallback bento layout
const layoutClasses = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-7",
  "md:col-span-5",
]

export function Services() {
  return (
    <section
      id="modules"
      className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden"
    >
      <div className="grid-lines opacity-40" />

      <div className="relative max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-12 gap-8 mb-20 md:mb-24">
          <div className="md:col-span-4">
            <span className="eyebrow-muted">04 — agents</span>
            <p className="mt-6 text-[14px] leading-[1.7] text-[var(--text-muted)] max-w-[36ch]">
              Έξι agents έτοιμοι. Δώδεκα στο roadmap. Διάλεξε αυτούς που χρειάζεσαι —
              δουλεύουν μαζί επειδή μοιράζονται το ίδιο μυαλό.
            </p>
          </div>
          <h2 className="md:col-span-8 font-display text-[40px] sm:text-[56px] md:text-[80px] lg:text-[100px] leading-[0.95] tracking-[-0.03em]">
            Διάλεξε ποια<br />
            <span className="italic text-[var(--plasma-mint)]">νοημοσύνη</span>{" "}
            δουλεύει για σένα.
          </h2>
        </div>

        {/* Desktop / tablet — 3D orbit */}
        <div className="hidden md:block relative h-[680px] lg:h-[760px] w-full overflow-hidden surface">
          <ModulesOrbit />
        </div>

        {/* Mobile — bento fallback (orbit is heavy and hard to interact on touch) */}
        <div className="md:hidden grid grid-cols-1 auto-rows-[280px] gap-4">
          {MODULES.map((m, i) => (
            <ModuleCard
              key={m.code}
              module={m}
              className={layoutClasses[i] || ""}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ModuleCard({
  module: m,
  className,
  index,
}: {
  module: (typeof MODULES)[number]
  className: string
  index: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      className={`group relative overflow-hidden surface-glow p-6 md:p-8 flex flex-col justify-between ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(50% 60% at 30% 20%, rgba(94,234,212,0.12), transparent 70%)",
        }}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)]">
          <span className="signal-dot" />
          <span>{m.code}</span>
        </div>
        <ArrowUpRight
          size={18}
          className="text-[var(--text-muted)] group-hover:text-[var(--plasma-mint)] group-hover:rotate-12 transition-all duration-300"
        />
      </div>

      <div className="relative mt-auto pt-10">
        <h3 className="font-display text-[28px] md:text-[36px] leading-[1.0] tracking-[-0.02em] text-[var(--text-primary)] mb-3">
          {m.name}
        </h3>
        <p className="font-display italic text-[18px] md:text-[22px] leading-[1.25] text-[var(--plasma-mint)] mb-5 max-w-[28ch]">
          {m.promise}
        </p>
        <p
          className="text-[13px] md:text-[14px] leading-[1.65] text-[var(--text-secondary)] max-w-[42ch] transition-all duration-500"
          style={{
            opacity: hovered ? 1 : 0.55,
            maxHeight: hovered ? 200 : 60,
            overflow: "hidden",
          }}
        >
          {m.body}
        </p>
      </div>
    </motion.article>
  )
}
