"use client"

import { useRef, useEffect, ReactNode, ElementType } from "react"

interface MagneticProps {
  children: ReactNode
  strength?: number  // 0..1, how much it follows the cursor
  radius?: number    // px from element edge to start pulling
  as?: ElementType
  className?: string
  href?: string
  onClick?: () => void
  type?: "button" | "submit"
}

/**
 * Magnetic wrapper — element drifts toward the cursor when nearby.
 * Uses transform-only animation (60fps safe).
 */
export function Magnetic({
  children,
  strength = 0.35,
  radius = 80,
  as: Tag = "div",
  className = "",
  href,
  onClick,
  type,
}: MagneticProps) {
  const ref = useRef<HTMLElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const raf = useRef(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      current.current.x = lerp(current.current.x, target.current.x, 0.18)
      current.current.y = lerp(current.current.y, target.current.y, 0.18)
      if (inner.current) {
        inner.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`
      }
      raf.current = requestAnimationFrame(tick)
    }

    const move = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      const pull = Math.max(0, 1 - dist / (Math.max(rect.width, rect.height) / 2 + radius))
      target.current = { x: dx * strength * pull, y: dy * strength * pull }
    }

    const reset = () => { target.current = { x: 0, y: 0 } }

    window.addEventListener("mousemove", move, { passive: true })
    el.addEventListener("mouseleave", reset)
    raf.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener("mousemove", move)
      el.removeEventListener("mouseleave", reset)
      cancelAnimationFrame(raf.current)
    }
  }, [strength, radius])

  return (
    <Tag
      ref={ref as never}
      className={className}
      href={href}
      onClick={onClick}
      type={type}
      style={{ display: "inline-flex" }}
    >
      <div ref={inner} style={{ display: "inline-flex", willChange: "transform" }}>
        {children}
      </div>
    </Tag>
  )
}
