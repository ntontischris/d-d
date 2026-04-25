"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

const lines = [
  { t: 80,   text: "$ d&d.ai boot --prod" },
  { t: 220,  text: "[ OK ] kernel.................. loaded" },
  { t: 380,  text: "[ OK ] neural-core............. online" },
  { t: 540,  text: "[ OK ] connectors.............. 8 detected" },
  { t: 700,  text: "[ OK ] agents.................. 6/12 ready" },
  { t: 860,  text: "[ OK ] memory.................. distributed" },
  { t: 1040, text: "[ OK ] reality.compiler........ green" },
  { t: 1240, text: "" },
  { t: 1340, text: "> welcome." },
]

const TOTAL = 2200

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true)
  const [shown, setShown] = useState<string[]>([])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = []

    lines.forEach((l, i) => {
      timeouts.push(
        setTimeout(() => {
          setShown((s) => {
            const n = [...s]
            n[i] = l.text
            return n
          })
        }, l.t)
      )
    })

    const start = performance.now()
    let raf = 0
    const tick = () => {
      const p = Math.min(1, (performance.now() - start) / TOTAL)
      setProgress(p)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const finish = setTimeout(() => {
      setVisible(false)
      setTimeout(onComplete, 600)
    }, TOTAL)

    return () => {
      timeouts.forEach(clearTimeout)
      clearTimeout(finish)
      cancelAnimationFrame(raf)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-[var(--space-void)] flex flex-col"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <div className="atmos-mesh" />
          <div className="grid-lines" />

          <div className="relative z-10 flex items-center justify-between px-6 md:px-10 py-5 border-b border-[var(--space-line)] font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)]">
            <span>d&d.ai // boot</span>
            <span className="flex items-center gap-2">
              <span className="signal-dot" />
              <span className="text-[var(--signal-online)]">live</span>
            </span>
          </div>

          <div className="relative z-10 flex-1 flex items-center justify-center px-6">
            <div className="w-full max-w-[640px] font-mono text-[13px] md:text-[14px] leading-[1.85] text-[var(--text-secondary)]">
              {shown.map((l, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className={
                    l.startsWith("[ OK ]")
                      ? "text-[var(--text-secondary)]"
                      : l.startsWith(">")
                      ? "text-[var(--plasma-mint)] mt-2 text-base md:text-lg"
                      : "text-[var(--text-muted)]"
                  }
                >
                  {l || " "}
                  {i === shown.length - 1 && i === lines.length - 1 && (
                    <span className="cursor-blink" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative z-10 px-6 md:px-10 py-5 border-t border-[var(--space-line)]">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)] mb-2">
              <span>initializing intelligence</span>
              <span className="tabular text-[var(--plasma-mint)]">
                {String(Math.floor(progress * 100)).padStart(3, "0")}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-[var(--space-line)] relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[var(--plasma-mint)]"
                style={{ width: `${progress * 100}%` }}
                animate={{
                  boxShadow: [
                    "0 0 12px rgba(94,234,212,0.6)",
                    "0 0 24px rgba(94,234,212,0.9)",
                    "0 0 12px rgba(94,234,212,0.6)",
                  ],
                }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
