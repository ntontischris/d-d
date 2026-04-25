"use client"

import { motion, useScroll, useTransform, MotionValue } from "framer-motion"
import { useRef } from "react"
import dynamic from "next/dynamic"

const NeuralCore = dynamic(
  () => import("./neural-core").then((m) => m.NeuralCore),
  { ssr: false, loading: () => null }
)

const layers = [
  {
    code: "L0",
    name: "Connectors",
    body: "Συνδέεται με Entersoft, Softone, SAP, αρχεία και APIs. Διαβάζει χωρίς να σπάει τίποτα.",
  },
  {
    code: "L1",
    name: "Memory",
    body: "Όλα τα δεδομένα σου γίνονται ένα ενιαίο, σημασιολογικό μνημονικό. Τα συστήματα μιλάνε επιτέλους.",
  },
  {
    code: "L2",
    name: "Reasoning",
    body: "Το core σκέφτεται. Αναγνωρίζει μοτίβα, ανωμαλίες, ευκαιρίες. Δεν περιμένει να ρωτήσεις.",
  },
  {
    code: "L3",
    name: "Agents",
    body: "Εξειδικευμένα AI που κάνουν τη δουλειά. Sales, Operations, Finance, Insights — και όσα φτιάξεις εσύ.",
  },
  {
    code: "L4",
    name: "Action",
    body: "Στέλνουν emails, αλλάζουν τιμές, εκδίδουν παραστατικά, ενημερώνουν συστήματα. Με δικό σου κανόνα και έλεγχο.",
  },
]

const PER_LAYER_VH = 100

export function ProcessTimeline() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })

  // active layer index, derived from scroll
  const activeIndex = useTransform(scrollYProgress, (p) => {
    const i = Math.floor(p * layers.length)
    return Math.min(layers.length - 1, Math.max(0, i))
  })

  return (
    <section ref={ref} id="core" className="relative">
      {/* Header */}
      <div className="px-6 md:px-10 pt-32 md:pt-48 pb-12 max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <span className="eyebrow-muted">03 — the system</span>
          </div>
          <h2 className="md:col-span-9 font-display text-[40px] sm:text-[56px] md:text-[80px] lg:text-[100px] leading-[0.95] tracking-[-0.03em]">
            Πέντε στρώσεις.<br />
            <span className="italic text-[var(--plasma-mint)]">Ένα μυαλό.</span>
          </h2>
        </div>
      </div>

      {/* Pinned scroll: 100vh per layer */}
      <div style={{ minHeight: `${layers.length * PER_LAYER_VH}vh` }}>
        <div className="sticky top-0 h-screen flex items-center px-6 md:px-10 overflow-hidden">
          <div className="absolute inset-0 grid-lines opacity-50" />

          <div className="relative max-w-[1400px] w-full mx-auto grid md:grid-cols-2 gap-8 items-center">
            {/* 3D core */}
            <div className="relative h-[55vh] md:h-[80vh]">
              <NeuralCore className="absolute inset-0" intensity={1.2} />
            </div>

            {/* Layer stack — only one card visible at a time, with smooth fade + slide */}
            <div className="relative h-[55vh] md:h-[80vh]">
              {/* progress rail (right side) */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3">
                {layers.map((_, i) => (
                  <ProgressTick key={i} index={i} activeIndex={activeIndex} />
                ))}
              </div>

              {layers.map((l, i) => (
                <LayerCard
                  key={l.code}
                  index={i}
                  total={layers.length}
                  scrollYProgress={scrollYProgress}
                  layer={l}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LayerCard({
  index,
  total,
  scrollYProgress,
  layer,
}: {
  index: number
  total: number
  scrollYProgress: MotionValue<number>
  layer: { code: string; name: string; body: string }
}) {
  // Each card occupies 1/total of the scroll. Inside, it ramps in (10%), stays (70%), ramps out (20%).
  const segment = 1 / total
  const start = index * segment
  const end = start + segment

  const inEnd = start + segment * 0.18
  const outStart = end - segment * 0.18

  // Opacity goes 0 → 1 → 1 → 0 — true off when inactive (no overlap bleed)
  const opacity = useTransform(
    scrollYProgress,
    [start, inEnd, outStart, end],
    [0, 1, 1, 0]
  )

  // Slide: enters from below, leaves upward
  const y = useTransform(
    scrollYProgress,
    [start, inEnd, outStart, end],
    [80, 0, 0, -80]
  )

  // Visibility hidden when fully transparent — kills DOM event/text overlap
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"))

  return (
    <motion.div
      style={{ opacity, y, visibility }}
      className="absolute inset-0 flex flex-col justify-center pr-12 md:pr-16 will-change-transform"
    >
      <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--magenta-hot)] mb-4">
        layer.{layer.code}
      </div>
      <h3 className="font-display text-[40px] md:text-[64px] leading-[0.95] tracking-[-0.02em] text-[var(--text-primary)] mb-5">
        {layer.name}
      </h3>
      <p className="text-[16px] md:text-[18px] leading-[1.7] text-[var(--text-secondary)] max-w-[44ch]">
        {layer.body}
      </p>
      <div className="mt-8 font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-subtle)]">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </motion.div>
  )
}

function ProgressTick({
  index,
  activeIndex,
}: {
  index: number
  activeIndex: MotionValue<number>
}) {
  const opacity = useTransform(activeIndex, (a) => (a === index ? 1 : 0.3))
  const width = useTransform(activeIndex, (a) => (a === index ? 28 : 14))
  const bg = useTransform(activeIndex, (a) =>
    a === index ? "var(--plasma-mint)" : "var(--space-line-strong)"
  )

  return (
    <motion.div
      style={{ opacity, width, background: bg }}
      className="h-[2px] transition-all duration-300"
    />
  )
}
