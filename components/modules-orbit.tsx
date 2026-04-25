"use client"

import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber"
import {
  Float,
  Icosahedron,
  RoundedBox,
  Text,
} from "@react-three/drei"
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
} from "@react-three/postprocessing"
import { Suspense, useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { MODULES } from "@/lib/copy"

const RADIUS = 4.6

function CoreMini() {
  const wire = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)

  useFrame((s) => {
    const t = s.clock.elapsedTime
    if (wire.current) {
      wire.current.rotation.x = t * 0.1
      wire.current.rotation.y = t * 0.14
    }
    if (inner.current) {
      inner.current.rotation.x = -t * 0.07
      inner.current.rotation.z = t * 0.09
    }
  })

  return (
    <group>
      <Icosahedron args={[1.4, 2]} ref={wire}>
        <meshBasicMaterial color="#5EEAD4" wireframe transparent opacity={0.55} />
      </Icosahedron>
      <Icosahedron args={[0.7, 0]} ref={inner}>
        <meshStandardMaterial
          color="#5EEAD4"
          emissive="#5EEAD4"
          emissiveIntensity={2}
          wireframe
        />
      </Icosahedron>
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshBasicMaterial color="#FF3D7F" />
      </mesh>
    </group>
  )
}

interface OrbitCardProps {
  index: number
  total: number
  module: (typeof MODULES)[number]
  rotationRef: React.MutableRefObject<number>
  selectedIndex: number | null
  onSelect: (i: number) => void
}

function OrbitCard({
  index,
  total,
  module: m,
  rotationRef,
  selectedIndex,
  onSelect,
}: OrbitCardProps) {
  const group = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const baseAngle = (index / total) * Math.PI * 2

  useFrame(() => {
    if (!group.current) return
    const angle = baseAngle + rotationRef.current
    group.current.position.x = Math.sin(angle) * RADIUS
    group.current.position.z = Math.cos(angle) * RADIUS
    group.current.lookAt(0, group.current.position.y, 100)
  })

  const isSelected = selectedIndex === index
  const isDimmed = selectedIndex !== null && !isSelected
  const accent = isSelected ? "#FF3D7F" : "#5EEAD4"
  const opacity = isDimmed ? 0.22 : 0.92

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.22}>
        <group
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation()
            setHovered(true)
            document.body.style.cursor = "pointer"
          }}
          onPointerOut={() => {
            setHovered(false)
            document.body.style.cursor = ""
          }}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation()
            onSelect(index)
          }}
          scale={isSelected ? 1.15 : hovered ? 1.06 : 1}
        >
          {/* edge glow ring */}
          <RoundedBox args={[2.26, 1.46, 0.02]} radius={0.05} smoothness={4} position={[0, 0, -0.03]}>
            <meshBasicMaterial
              color={accent}
              transparent
              opacity={isSelected ? 0.9 : hovered ? 0.6 : 0.28}
            />
          </RoundedBox>

          {/* card body */}
          <RoundedBox args={[2.2, 1.4, 0.06]} radius={0.05} smoothness={4}>
            <meshStandardMaterial
              color="#0B0E1A"
              emissive={accent}
              emissiveIntensity={isSelected ? 0.55 : hovered ? 0.32 : 0.14}
              transparent
              opacity={opacity}
              roughness={0.45}
              metalness={0.25}
            />
          </RoundedBox>

          {/* code (top-left) */}
          <Text
            position={[-0.95, 0.5, 0.05]}
            fontSize={0.085}
            color="#5EEAD4"
            anchorX="left"
            anchorY="middle"
            letterSpacing={0.18}
            outlineWidth={0}
          >
            {m.code}
          </Text>

          {/* status (top-right) */}
          <Text
            position={[0.95, 0.5, 0.05]}
            fontSize={0.075}
            color="#4ADE80"
            anchorX="right"
            anchorY="middle"
            letterSpacing={0.15}
          >
            • READY
          </Text>

          {/* name */}
          <Text
            position={[-0.95, 0.05, 0.05]}
            fontSize={0.24}
            color="#F4F4F8"
            anchorX="left"
            anchorY="middle"
            maxWidth={2.0}
          >
            {m.name}
          </Text>

          {/* promise */}
          <Text
            position={[-0.95, -0.4, 0.05]}
            fontSize={0.09}
            color={accent}
            anchorX="left"
            anchorY="middle"
            maxWidth={2.0}
          >
            {m.promise}
          </Text>
        </group>
      </Float>
    </group>
  )
}

function OrbitScene({
  selectedIndex,
  onSelect,
}: {
  selectedIndex: number | null
  onSelect: (i: number) => void
}) {
  const rotation = useRef(0)
  const target = useRef(0)

  useFrame(() => {
    if (selectedIndex === null) {
      target.current += 0.0028
    }
    rotation.current += (target.current - rotation.current) * 0.08
  })

  // when a card is selected, snap target so it faces the camera (z = +RADIUS → angle 0)
  useEffect(() => {
    if (selectedIndex === null) return
    const baseAngle = (selectedIndex / MODULES.length) * Math.PI * 2
    let t = -baseAngle
    while (t - target.current > Math.PI) t -= Math.PI * 2
    while (t - target.current < -Math.PI) t += Math.PI * 2
    target.current = t
  }, [selectedIndex])

  return (
    <group>
      <CoreMini />
      {MODULES.map((m, i) => (
        <OrbitCard
          key={m.code}
          index={i}
          total={MODULES.length}
          module={m}
          rotationRef={rotation}
          selectedIndex={selectedIndex}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

export function ModulesOrbit() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 1.2, 7.5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <pointLight position={[8, 8, 6]} intensity={1.2} color="#5EEAD4" />
          <pointLight position={[-8, -4, -4]} intensity={1.0} color="#FF3D7F" />
          <pointLight position={[0, 6, -6]} intensity={0.7} color="#7C3AED" />

          <OrbitScene
            selectedIndex={selected}
            onSelect={(i) => setSelected((s) => (s === i ? null : i))}
          />

          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={0.95}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
            <ChromaticAberration
              offset={new THREE.Vector2(0.0014, 0.0014)}
              radialModulation={false}
              modulationOffset={0}
            />
            <Vignette eskil={false} offset={0.18} darkness={0.6} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      {/* Detail panel — DOM overlay (richer typography than 3D Text) */}
      {selected !== null && (
        <ModuleDetail
          module={MODULES[selected]}
          onClose={() => setSelected(null)}
        />
      )}

      {/* Hint — bottom strip */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-subtle)] pointer-events-none">
        click any agent to focus
      </div>
    </div>
  )
}

function ModuleDetail({
  module: m,
  onClose,
}: {
  module: (typeof MODULES)[number]
  onClose: () => void
}) {
  return (
    <div
      className="absolute right-0 top-0 h-full w-full sm:w-[400px] md:w-[440px] surface p-7 md:p-9 overflow-y-auto"
      style={{
        boxShadow: "-30px 0 80px rgba(6,7,13,0.75)",
        animation: "slideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)]">
          <span className="signal-dot" />
          {m.code}
        </div>
        <button
          onClick={onClose}
          className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)] hover:text-[var(--magenta-hot)] transition-colors"
        >
          [ close ]
        </button>
      </div>

      <h3 className="font-display text-[40px] md:text-[52px] leading-[0.95] tracking-[-0.02em] text-[var(--text-primary)] mb-4">
        {m.name}
      </h3>
      <p className="font-display italic text-[20px] md:text-[24px] leading-[1.25] text-[var(--plasma-mint)] mb-6">
        {m.promise}
      </p>
      <p className="text-[14px] md:text-[15px] leading-[1.7] text-[var(--text-secondary)]">
        {m.body}
      </p>

      <div className="mt-10 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-subtle)] space-y-2">
        <div>// click another agent to switch</div>
        <div>// click outside to deselect</div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  )
}
