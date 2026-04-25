"use client"

import { useState, useEffect, useCallback } from "react"
import dynamic from "next/dynamic"
import { LoadingScreen } from "@/components/loading-screen"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { MarqueeStrip } from "@/components/marquee-strip"
import { About } from "@/components/about"
import { WhatIsIt } from "@/components/what-is-it"
import { ProcessTimeline } from "@/components/process-timeline"
import { Services } from "@/components/services"
import { TechStack } from "@/components/tech-stack"
import { TheFuture } from "@/components/the-future"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { PageWipe } from "@/components/page-wipe"

const ShaderBackground = dynamic(
  () => import("@/components/shader-background").then((m) => m.ShaderBackground),
  { ssr: false, loading: () => null }
)

const sectionIds = ["hero", "pain", "what", "core", "modules", "connectors", "future", "partner"]

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState("hero")

  const handleLoadingComplete = useCallback(() => setLoading(false), [])

  useEffect(() => {
    if (loading) return
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const ob = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActiveSection(id)
          })
        },
        { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
      )
      ob.observe(el)
      observers.push(ob)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [loading])

  return (
    <>
      <CustomCursor />
      {!loading && <ShaderBackground />}
      {!loading && <PageWipe activeSection={activeSection} />}
      <div className="grain" />

      <LoadingScreen onComplete={handleLoadingComplete} />

      {!loading && (
        <main className="relative cursor-none">
          <Navigation activeSection={activeSection} />
          <Hero />
          <MarqueeStrip />
          <About />
          <WhatIsIt />
          <ProcessTimeline />
          <Services />
          <TechStack />
          <TheFuture />
          <CTASection />
          <Footer />
        </main>
      )}
    </>
  )
}
