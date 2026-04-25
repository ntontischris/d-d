"use client"

import { motion } from "framer-motion"
import { PAIN_POINTS } from "@/lib/copy"

export function About() {
  return (
    <section
      id="pain"
      className="relative py-32 md:py-48 px-6 md:px-10 overflow-hidden"
    >
      <div className="grid-lines opacity-50" />

      <div className="relative max-w-[1400px] mx-auto">
        {/* Section header — asymmetric, hung outside the main column */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-20 md:mb-32">
          <motion.div
            className="md:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow-muted">01 — the symptoms</span>
          </motion.div>

          <motion.h2
            className="md:col-span-9 font-display text-[40px] sm:text-[56px] md:text-[80px] lg:text-[100px] leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Δεν έχεις πρόβλημα<br />
            με την <span className="italic text-[var(--magenta-hot)]">τεχνολογία</span>.<br />
            Έχεις πρόβλημα<br />
            με τη <span className="italic text-[var(--plasma-mint)]">νοημοσύνη</span>.
          </motion.h2>
        </div>

        {/* Pain points — asymmetric staircase layout */}
        <div className="space-y-20 md:space-y-32">
          {PAIN_POINTS.map((p, i) => {
            const offset = i % 2 === 0 ? "md:ml-0" : "md:ml-[20%]"
            return (
              <motion.article
                key={p.n}
                className={`grid md:grid-cols-12 gap-6 md:gap-10 ${offset}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="md:col-span-2">
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)] mb-2">
                    pain.{p.n}
                  </div>
                  <div className="h-px w-12 bg-[var(--magenta-hot)]" />
                </div>

                <div className="md:col-span-7">
                  <h3 className="font-display text-[28px] md:text-[40px] lg:text-[52px] leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-5">
                    {p.title}
                  </h3>
                  <p className="text-[15px] md:text-[17px] leading-[1.7] text-[var(--text-secondary)] max-w-[52ch]">
                    {p.body}
                  </p>
                </div>

                <div className="md:col-span-3 hidden md:block">
                  <div className="h-full flex items-end">
                    <div className="font-display italic text-[100px] leading-[0.85] text-[var(--space-elevated)] select-none">
                      {p.n}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
