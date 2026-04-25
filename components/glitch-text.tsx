"use client"

import { ReactNode } from "react"

interface GlitchTextProps {
  children: string
  className?: string
  always?: boolean
}

/**
 * RGB-split glitch effect with scanlines.
 * Triggers on hover by default, or always-on if `always`.
 */
export function GlitchText({ children, className = "", always = false }: GlitchTextProps) {
  return (
    <span
      className={`glitch ${always ? "glitch--always" : ""} ${className}`}
      data-text={children}
    >
      {children}
      <style jsx>{`
        .glitch {
          position: relative;
          display: inline-block;
        }
        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.18s ease;
        }
        .glitch::before {
          color: var(--magenta-hot);
          text-shadow: 0 0 14px rgba(255, 61, 127, 0.55);
          mix-blend-mode: screen;
          transform: translate(-2.5px, 0);
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
        }
        .glitch::after {
          color: var(--plasma-mint);
          text-shadow: 0 0 14px rgba(94, 234, 212, 0.55);
          mix-blend-mode: screen;
          transform: translate(2.5px, 0);
          clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
        }
        .glitch:hover::before,
        .glitch:hover::after,
        .glitch--always::before,
        .glitch--always::after {
          opacity: 1;
          animation: glitch-jitter 1.6s steps(2, end) infinite;
        }
        @keyframes glitch-jitter {
          0%   { transform: translate(-2.5px, 0); }
          20%  { transform: translate(-3.5px, 1px); }
          40%  { transform: translate(-1.5px, -1px); }
          60%  { transform: translate(-3px, 0.5px); }
          80%  { transform: translate(-2px, -0.5px); }
          100% { transform: translate(-2.5px, 0); }
        }
        .glitch:hover::after,
        .glitch--always::after {
          animation-direction: reverse;
        }
      `}</style>
    </span>
  )
}

interface KineticSlotProps {
  words: readonly string[]
  interval?: number
  className?: string
}

/**
 * Word that morphs through a list — for kinetic typography slots.
 * Uses CSS animation cycling between transforms; one word visible at a time.
 */
export function KineticSlot({ words, interval = 1800, className = "" }: KineticSlotProps) {
  return (
    <span className={`kinetic-slot ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="kinetic-word" style={{ animationDelay: `${i * interval}ms`, animationDuration: `${words.length * interval}ms` }}>
          {w}
        </span>
      ))}
      <span className="kinetic-spacer" aria-hidden>{longest(words)}</span>
      <style jsx>{`
        .kinetic-slot {
          position: relative;
          display: inline-flex;
          vertical-align: baseline;
        }
        .kinetic-word {
          position: absolute;
          inset: 0;
          opacity: 0;
          transform: translateY(40%);
          animation-name: slot;
          animation-iteration-count: infinite;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
          color: var(--magenta-hot);
          font-style: italic;
          white-space: nowrap;
        }
        .kinetic-spacer {
          opacity: 0;
          pointer-events: none;
          font-style: italic;
          white-space: nowrap;
        }
        @keyframes slot {
          0%, 4%   { opacity: 0; transform: translateY(60%); }
          8%, 22%  { opacity: 1; transform: translateY(0%);   }
          26%, 100% { opacity: 0; transform: translateY(-60%); }
        }
      `}</style>
    </span>
  )
}

function longest(arr: readonly string[]): string {
  return arr.reduce((a, b) => (a.length >= b.length ? a : b), "")
}
