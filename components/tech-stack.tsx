"use client"

import { motion } from "framer-motion"
import { CONNECTORS } from "@/lib/copy"

export function TechStack() {
  return (
    <section
      id="connectors"
      className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50vw 50vh at 50% 50%, rgba(94,234,212,0.06), transparent 70%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="md:col-span-3">
            <span className="eyebrow-muted">05 — connectors</span>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-[40px] sm:text-[56px] md:text-[80px] lg:text-[100px] leading-[0.95] tracking-[-0.03em]">
              Δουλεύουμε <span className="italic text-[var(--plasma-mint)]">μαζί</span><br />
              με ό,τι ήδη <span className="italic">έχεις.</span>
            </h2>
            <p className="mt-8 text-[16px] md:text-[18px] leading-[1.7] text-[var(--text-secondary)] max-w-[58ch]">
              Δεν σου ζητάμε να πετάξεις το Entersoft σου την Δευτέρα. Συνδεόμαστε,
              διαβάζουμε, βάζουμε νοημοσύνη πάνω. Όταν είσαι έτοιμος να μεταβείς πλήρως,
              είμαστε εδώ.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--space-line)] border border-[var(--space-line)]">
          {CONNECTORS.map((c, i) => (
            <motion.div
              key={c}
              className="group relative bg-[var(--space-void)] aspect-[16/10] flex items-center justify-center p-6 hover:bg-[var(--space-deep)] transition-colors duration-500"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
            >
              <div className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-subtle)]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="font-display text-[22px] md:text-[28px] leading-none text-[var(--text-secondary)] group-hover:text-[var(--plasma-mint)] transition-colors duration-300">
                {c}
              </div>
              <div className="absolute bottom-3 right-4 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.25em] uppercase text-[var(--signal-online)]">
                <span className="signal-dot" />
                ready
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--text-muted)]">
          + custom connectors on request
        </p>
      </div>
    </section>
  )
}
