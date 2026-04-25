"use client"

import { FOOTER_STATUS } from "@/lib/copy"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-[var(--space-line)] px-6 md:px-10 py-12 md:py-16 overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(40vw 30vh at 50% 100%, rgba(94,234,212,0.08), transparent 70%)",
        }}
      />

      <div className="max-w-[1400px] mx-auto">
        <div className="font-display text-[80px] sm:text-[140px] md:text-[200px] lg:text-[260px] leading-[0.85] tracking-[-0.045em] mb-12 md:mb-16">
          <span className="text-[var(--text-primary)]">d&d</span>
          <span className="italic text-[var(--plasma-mint)]">.ai</span>
        </div>

        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-[var(--space-line)]">
          <div className="md:col-span-6">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)] mb-4">
              system status
            </div>
            <ul className="font-mono text-[12px] text-[var(--text-secondary)] space-y-1.5">
              {FOOTER_STATUS.map((s) => (
                <li key={s.label} className="flex items-center gap-3">
                  <span className="signal-dot" />
                  <span className="text-[var(--text-muted)] w-32">{s.label}</span>
                  <span className="text-[var(--text-primary)]">{s.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)] mb-4">
              contact
            </div>
            <a
              href="mailto:hello@dnd.ai"
              className="block font-display text-[20px] md:text-[24px] text-[var(--text-primary)] hover:text-[var(--plasma-mint)] transition-colors"
            >
              hello@dnd.ai
            </a>
            <div className="mt-2 font-mono text-[12px] text-[var(--text-muted)]">
              Athens · Thessaloniki
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)] mb-4">
              navigate
            </div>
            <ul className="font-mono text-[13px] text-[var(--text-secondary)] space-y-1.5">
              <li><a href="#pain" className="hover:text-[var(--plasma-mint)] transition-colors">→ Πρόβλημα</a></li>
              <li><a href="#core" className="hover:text-[var(--plasma-mint)] transition-colors">→ Σύστημα</a></li>
              <li><a href="#modules" className="hover:text-[var(--plasma-mint)] transition-colors">→ Agents</a></li>
              <li><a href="#connectors" className="hover:text-[var(--plasma-mint)] transition-colors">→ Connectors</a></li>
              <li><a href="#partner" className="hover:text-[var(--plasma-mint)] transition-colors">→ Apply</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
          <div>© {year} d&d.ai · all systems intentional</div>
          <div className="flex gap-6">
            <span>// privacy</span>
            <span>// terms</span>
            <span className="text-[var(--plasma-mint)]">// v0.1.α</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
