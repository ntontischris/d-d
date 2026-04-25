"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { FUTURE_LINES } from "@/lib/copy"

export function TheFuture() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  return (
    <section
      ref={ref}
      id="future"
      className="relative min-h-[110vh] flex items-center px-6 md:px-10 py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70vw 60vh at 50% 60%, rgba(255,61,127,0.18), transparent 60%), radial-gradient(60vw 50vh at 30% 30%, rgba(124,58,237,0.18), transparent 60%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto w-full">
        <motion.div
          className="eyebrow-muted mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          06 — the future
        </motion.div>

        <h2 className="font-display text-[44px] sm:text-[68px] md:text-[100px] lg:text-[140px] leading-[0.92] tracking-[-0.035em]">
          {FUTURE_LINES.map((line, i) => {
            const start = i / FUTURE_LINES.length
            const end = start + 0.6 / FUTURE_LINES.length
            return (
              <FutureLine
                key={i}
                line={line}
                index={i}
                start={start}
                end={end}
                scrollYProgress={scrollYProgress}
              />
            )
          })}
        </h2>

        <motion.p
          className="mt-16 font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--text-muted)] max-w-[42ch]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          // d&d.ai is being built right now. <br />
          // we are looking for the first 5 design partners.
        </motion.p>
      </div>
    </section>
  )
}

function FutureLine({
  line,
  index,
  start,
  end,
  scrollYProgress,
}: {
  line: string
  index: number
  start: number
  end: number
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"]
}) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1])
  const isMintAccent = index === 1
  const isItalic = index >= 2

  return (
    <motion.div
      style={{ opacity }}
      className="overflow-hidden"
    >
      <span
        className={[
          "block",
          isItalic ? "italic" : "",
          isMintAccent
            ? "text-[var(--plasma-mint)]"
            : index === 0
            ? "text-[var(--text-primary)]"
            : "text-[var(--text-secondary)]",
        ].join(" ")}
      >
        {line}
      </span>
    </motion.div>
  )
}
