"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Section wipe transition.
 * Watches `activeSection`. When it changes, plays a clip-path curtain reveal
 * across the viewport (alternating mint / magenta direction per section).
 */

interface PageWipeProps {
  activeSection: string
}

export function PageWipe({ activeSection }: PageWipeProps) {
  const last = useRef<string>(activeSection)
  const [pulse, setPulse] = useState(0)
  const [color, setColor] = useState<"mint" | "magenta">("mint")
  const [direction, setDirection] = useState<"l" | "r">("r")

  useEffect(() => {
    if (last.current === activeSection) return
    last.current = activeSection
    setColor((c) => (c === "mint" ? "magenta" : "mint"))
    setDirection((d) => (d === "r" ? "l" : "r"))
    setPulse((p) => p + 1)
  }, [activeSection])

  const c =
    color === "mint" ? "var(--plasma-mint)" : "var(--magenta-hot)"

  return (
    <div
      key={pulse}
      className="fixed inset-0 z-[9996] pointer-events-none overflow-hidden"
      aria-hidden
    >
      {/* leading edge — thin glowing line that sweeps */}
      <div
        className="absolute inset-y-0 w-[2px]"
        style={{
          background: c,
          boxShadow: `0 0 60px ${c}, 0 0 120px ${c}`,
          animation: `wipe-line-${direction} 0.9s cubic-bezier(0.83, 0, 0.17, 1) forwards`,
          opacity: pulse > 0 ? 1 : 0,
        }}
      />
      {/* trailing translucent panel */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(${direction === "r" ? "90deg" : "270deg"},
            transparent 0%,
            ${c}22 35%,
            ${c}44 50%,
            ${c}22 65%,
            transparent 100%)`,
          mixBlendMode: "screen",
          animation: `wipe-panel-${direction} 0.9s cubic-bezier(0.83, 0, 0.17, 1) forwards`,
          opacity: pulse > 0 ? 1 : 0,
        }}
      />

      <style jsx>{`
        @keyframes wipe-line-r {
          from { left: -2px; }
          to   { left: 100%; }
        }
        @keyframes wipe-line-l {
          from { left: 100%; }
          to   { left: -2px; }
        }
        @keyframes wipe-panel-r {
          0%   { transform: translateX(-100%); opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        @keyframes wipe-panel-l {
          0%   { transform: translateX(100%); opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translateX(-100%); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          div { animation: none !important; opacity: 0 !important; }
        }
      `}</style>
    </div>
  )
}
