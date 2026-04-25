"use client"

import { useEffect, useRef, useState } from "react"

const TRAIL_LEN = 14

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<(HTMLDivElement | null)[]>([])
  const [hovering, setHovering] = useState(false)
  const target = useRef({ x: -100, y: -100 })
  const positions = useRef<{ x: number; y: number }[]>(
    Array.from({ length: TRAIL_LEN + 1 }, () => ({ x: -100, y: -100 }))
  )
  const raf = useRef(0)

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 768) return

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
    }

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const interactive =
        t.closest("a") ||
        t.closest("button") ||
        t.closest("input") ||
        t.closest("textarea") ||
        t.closest("[data-magnetic]")
      setHovering(Boolean(interactive))
    }

    const lerp = (a: number, b: number, k: number) => a + (b - a) * k

    const tick = () => {
      // head follows target tightly
      positions.current[0].x = lerp(positions.current[0].x, target.current.x, 0.22)
      positions.current[0].y = lerp(positions.current[0].y, target.current.y, 0.22)

      // each trail node lerps toward the previous one
      for (let i = 1; i < positions.current.length; i++) {
        positions.current[i].x = lerp(
          positions.current[i].x,
          positions.current[i - 1].x,
          0.32
        )
        positions.current[i].y = lerp(
          positions.current[i].y,
          positions.current[i - 1].y,
          0.32
        )
      }

      // apply
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${positions.current[0].x}px, ${positions.current[0].y}px) translate(-50%, -50%)`
      }
      trailRefs.current.forEach((node, i) => {
        if (!node) return
        const p = positions.current[i + 1]
        node.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`
      })

      raf.current = requestAnimationFrame(tick)
    }

    document.addEventListener("mousemove", onMove)
    document.addEventListener("mouseover", onOver)
    raf.current = requestAnimationFrame(tick)

    return () => {
      document.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseover", onOver)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      {/* trail nodes (rendered behind, fading) */}
      {Array.from({ length: TRAIL_LEN }).map((_, i) => {
        const pct = i / TRAIL_LEN
        const size = 6 + (1 - pct) * 8
        const opacity = (1 - pct) * 0.45
        return (
          <div
            key={i}
            ref={(el) => { trailRefs.current[i] = el }}
            className="fixed top-0 left-0 z-[9997] pointer-events-none hidden md:block rounded-full"
            style={{
              width: size,
              height: size,
              background: i % 3 === 0 ? "rgba(255,61,127,0.9)" : "rgba(94,234,212,0.9)",
              opacity,
              filter: `blur(${pct * 2}px)`,
              mixBlendMode: "screen",
            }}
          />
        )
      })}

      {/* main cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none hidden md:block"
        style={{
          width: hovering ? 56 : 14,
          height: hovering ? 56 : 14,
          borderRadius: "50%",
          border: hovering ? "1px solid rgba(94,234,212,0.7)" : "none",
          background: hovering ? "rgba(94,234,212,0.06)" : "rgba(94,234,212,1)",
          backdropFilter: hovering ? "blur(6px)" : "none",
          transition:
            "width 0.28s ease, height 0.28s ease, background 0.28s ease, border 0.28s ease, backdrop-filter 0.28s ease",
          mixBlendMode: "difference",
          boxShadow: hovering ? "0 0 30px rgba(94,234,212,0.5)" : "0 0 20px rgba(94,234,212,0.6)",
        }}
      />
    </>
  )
}
