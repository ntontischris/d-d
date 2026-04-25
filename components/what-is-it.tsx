"use client"

import { motion } from "framer-motion"

export function WhatIsIt() {
  return (
    <section
      id="what"
      className="relative min-h-[110vh] flex items-center px-6 md:px-10 py-32 overflow-hidden"
    >
      {/* atmospheric backdrop */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60vw 60vh at 80% 20%, rgba(124,58,237,0.18), transparent 60%), radial-gradient(50vw 50vh at 10% 90%, rgba(94,234,212,0.12), transparent 60%)",
        }}
      />
      <div className="grid-lines opacity-50" />

      <div className="relative max-w-[1400px] mx-auto w-full grid md:grid-cols-12 gap-10">
        {/* Left — eyebrow + meta */}
        <div className="md:col-span-4 md:sticky md:top-32 self-start">
          <div className="eyebrow mb-6">02 — what it is</div>
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--text-muted)] space-y-2">
            <div>kind:        platform</div>
            <div>category:    business OS</div>
            <div>built-with:  intelligence</div>
            <div>replaces:    eventually, all of it</div>
          </div>
        </div>

        {/* Right — manifesto */}
        <div className="md:col-span-8">
          <motion.h2
            className="font-display text-[36px] sm:text-[52px] md:text-[72px] lg:text-[92px] leading-[1.0] tracking-[-0.03em]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[var(--text-primary)]">Δεν είναι ένα ακόμα </span>
            <span className="italic text-[var(--text-subtle)]">ERP.</span>
            <br />
            <span className="text-[var(--text-primary)]">Δεν είναι ένα ακόμα </span>
            <span className="italic text-[var(--text-subtle)]">CRM.</span>
            <br />
            <span className="text-[var(--text-primary)]">Δεν είναι chatbot.</span>
            <br />
            <span className="italic text-[var(--plasma-mint)]">Είναι το λειτουργικό σύστημα</span>
            <br />
            <span className="italic text-[var(--plasma-mint)]">της επιχείρησής σου.</span>
          </motion.h2>

          <motion.div
            className="mt-12 md:mt-16 grid sm:grid-cols-2 gap-8 max-w-[640px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--magenta-hot)] mb-3">
                core
              </div>
              <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                Ένας ζωντανός νευρωνικός πυρήνας που κρατάει όλη τη γνώση
                της επιχείρησής σου σε ένα μέρος. Δεν είναι βάση δεδομένων —
                είναι μνήμη.
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--plasma-mint)] mb-3">
                agents
              </div>
              <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                Ξεχωριστές νοημοσύνες, η καθεμιά εξειδικευμένη σε ένα κομμάτι.
                Διαλέγεις ποιες δουλεύουν για σένα. Επικοινωνούν μεταξύ τους
                χωρίς να τους το ζητάς.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
