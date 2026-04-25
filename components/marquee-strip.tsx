"use client"

import { MANIFESTO } from "@/lib/copy"

const Bullet = () => (
  <span className="mx-8 text-[var(--magenta-hot)] text-2xl leading-none align-middle">
    ✦
  </span>
)

export function MarqueeStrip() {
  const row = (
    <div className="flex items-center whitespace-nowrap font-display text-[40px] md:text-[64px] leading-none tracking-[-0.02em]">
      {MANIFESTO.map((m, i) => (
        <span key={i} className="flex items-center">
          <span className="text-[var(--text-primary)]">{m}</span>
          <Bullet />
        </span>
      ))}
    </div>
  )

  const reverseRow = (
    <div className="flex items-center whitespace-nowrap font-display italic text-[40px] md:text-[64px] leading-none tracking-[-0.02em]">
      {[...MANIFESTO].reverse().map((m, i) => (
        <span key={i} className="flex items-center">
          <span className="text-[var(--plasma-mint)]">{m}</span>
          <Bullet />
        </span>
      ))}
    </div>
  )

  return (
    <section className="relative py-16 md:py-24 border-y border-[var(--space-line)] overflow-hidden">
      <div className="space-y-6 md:space-y-10">
        <div className="overflow-hidden">
          <div className="flex w-max marquee-l">
            {row}
            {row}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="flex w-max marquee-r">
            {reverseRow}
            {reverseRow}
          </div>
        </div>
      </div>
    </section>
  )
}
