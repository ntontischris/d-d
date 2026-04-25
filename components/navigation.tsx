"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/lib/copy"

export function Navigation({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[rgba(6,7,13,0.78)] backdrop-blur-xl border-b border-[var(--space-line)]"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2.6, duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="group flex items-center gap-2.5">
            <span className="signal-dot" />
            <span className="font-display text-2xl tracking-tight text-[var(--text-primary)]">
              d&d
            </span>
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--plasma-mint)] mt-1.5">
              .ai
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link, i) => {
              const active = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative font-mono text-[11px] tracking-[0.22em] uppercase transition-colors duration-300"
                  style={{ color: active ? "var(--plasma-mint)" : "var(--text-muted)" }}
                >
                  <span className="text-[var(--text-subtle)] mr-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                  <span
                    className="absolute -bottom-2 left-0 h-px bg-[var(--plasma-mint)] transition-all duration-300"
                    style={{ width: active ? "100%" : "0%" }}
                  />
                  <span className="absolute -bottom-2 left-0 h-px bg-[var(--plasma-mint)] w-0 transition-all duration-300 group-hover:w-full" />
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-4">
            <a href="#partner" className="hidden md:inline-flex btn-magenta !py-2.5 !px-5 !text-[10px]">
              <span className="signal-dot" style={{ background: "var(--space-void)" }} />
              Apply
            </a>
            <button
              className="md:hidden text-[var(--text-primary)] p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[rgba(6,7,13,0.97)] backdrop-blur-xl flex flex-col items-center justify-center gap-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="font-display text-4xl text-[var(--text-primary)] tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                onClick={() => setMobileOpen(false)}
              >
                <span className="font-mono text-xs text-[var(--plasma-mint)] mr-3 align-top">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#partner"
              className="btn-magenta mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              onClick={() => setMobileOpen(false)}
            >
              Apply
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
