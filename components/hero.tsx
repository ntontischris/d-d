"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import dynamic from "next/dynamic"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { HERO_STATS, KINETIC_WORDS } from "@/lib/copy"
import { Magnetic } from "./magnetic"
import { GlitchText, KineticSlot } from "./glitch-text"

const NeuralCore = dynamic(
  () => import("./neural-core").then((m) => m.NeuralCore),
  { ssr: false, loading: () => null }
)

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const coreParallax = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden"
    >
      <div className="grid-lines" />

      {/* 3D Core — bleeds off the right edge, asymmetric */}
      <motion.div
        className="absolute top-0 right-[-15%] md:right-[-10%] w-[110%] md:w-[70%] h-full pointer-events-none"
        style={{ y: coreParallax }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.8, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <NeuralCore className="w-full h-full" intensity={1} />
      </motion.div>

      {/* Asymmetric content — left-anchored, NOT centered */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-24 min-h-screen flex flex-col">
        {/* eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-8 md:mb-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.6 }}
        >
          <span className="signal-dot" />
          <span className="eyebrow text-[var(--plasma-mint)]">
            v0.1.α / pre-launch / accepting design partners
          </span>
        </motion.div>

        {/* Headline — editorial italic, left-anchored */}
        <h1 className="font-display text-[44px] sm:text-[60px] md:text-[88px] lg:text-[120px] leading-[0.92] tracking-[-0.035em] max-w-[14ch]">
          {[
            { t: "The", italic: false },
            { t: "Operating", italic: false },
            { t: "System", italic: false, glitch: true },
            { t: "for", italic: true },
            { t: "businesses", italic: true },
            { t: "that", italic: true },
            { t: "think.", italic: true, accent: true },
          ].map((w, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.18em] align-bottom">
              <motion.span
                className={`inline-block ${w.italic ? "italic" : "not-italic"} ${w.accent ? "text-[var(--plasma-mint)]" : "text-[var(--text-primary)]"}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  delay: 2.9 + i * 0.08,
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {w.glitch ? <GlitchText>{w.t}</GlitchText> : w.t}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Kinetic slot — "Σκέφτεται για τις [πωλήσεις/παραγγελίες/...] σου." */}
        <motion.div
          className="mt-6 md:mt-8 font-display text-[22px] sm:text-[28px] md:text-[36px] tracking-[-0.02em] leading-[1.1] text-[var(--text-secondary)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 0.7 }}
        >
          Σκέφτεται για τις{" "}
          <KineticSlot words={KINETIC_WORDS} />
        </motion.div>

        {/* Subtitle — left-anchored, narrow column */}
        <motion.p
          className="mt-6 md:mt-8 max-w-[42ch] text-[15px] md:text-[17px] leading-[1.65] text-[var(--text-secondary)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8, duration: 0.7 }}
        >
          Ένα σύστημα. Άπειροι AI agents. Συνδέεται με ό,τι ήδη έχεις —
          Entersoft, Softone, SAP — μέχρι να μην το χρειάζεσαι πια.
        </motion.p>

        {/* CTAs — magnetic */}
        <motion.div
          className="mt-10 md:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.0, duration: 0.7 }}
        >
          <Magnetic as="a" href="#partner" className="btn-magnetic-wrap" strength={0.4}>
            <span className="btn-magenta" data-magnetic>
              Apply as design partner
              <ArrowUpRight size={14} strokeWidth={2.4} />
            </span>
          </Magnetic>
          <Magnetic as="a" href="#core" className="btn-magnetic-wrap" strength={0.3}>
            <span className="btn-ghost" data-magnetic>
              See the system
              <ArrowDown size={14} strokeWidth={2.4} />
            </span>
          </Magnetic>
        </motion.div>

        {/* Stats — anchored bottom-left, asymmetric */}
        <motion.div
          className="mt-auto pt-16 md:pt-24 grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-6 max-w-[640px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2, duration: 0.8 }}
        >
          {HERO_STATS.map((s, i) => (
            <motion.div
              key={i}
              className="border-l border-[var(--space-line-strong)] pl-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.3 + i * 0.1, duration: 0.5 }}
            >
              <div className="font-display text-3xl md:text-4xl text-[var(--plasma-mint)] tabular leading-none">
                {s.value}
              </div>
              <div className="mt-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: indicatorOpacity }}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--text-muted)]">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-[var(--text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
