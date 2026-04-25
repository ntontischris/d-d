"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Icosahedron, Points, PointMaterial } from "@react-three/drei"
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
  Noise,
} from "@react-three/postprocessing"
import { BlendFunction } from "postprocessing"
import { Suspense, useMemo, useRef } from "react"
import * as THREE from "three"

/**
 * NeuralCore — the 3D centerpiece.
 * - Wireframe icosahedron, slowly distorting
 * - Inner glowing solid core
 * - Particle field orbiting it
 * - Reacts subtly to mouse via parent (intensity prop)
 */

function CoreMesh({ intensity = 1 }: { intensity?: number }) {
  const wireRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const ringsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.08
      wireRef.current.rotation.y = t * 0.12
      const s = 1 + Math.sin(t * 0.6) * 0.04 * intensity
      wireRef.current.scale.setScalar(s)
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.05
      innerRef.current.rotation.z = t * 0.07
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z = t * 0.15
    }
  })

  return (
    <group>
      {/* Outer wireframe shell */}
      <Icosahedron args={[2.4, 3]} ref={wireRef}>
        <meshBasicMaterial
          color="#5EEAD4"
          wireframe
          transparent
          opacity={0.55}
        />
      </Icosahedron>

      {/* Inner glowing core */}
      <Icosahedron args={[1.1, 1]} ref={innerRef}>
        <meshStandardMaterial
          color="#5EEAD4"
          emissive="#5EEAD4"
          emissiveIntensity={1.6 * intensity}
          roughness={0.2}
          metalness={0.7}
          wireframe
        />
      </Icosahedron>

      {/* Magenta hot spot */}
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#FF3D7F" />
      </mesh>

      {/* Orbital rings */}
      <group ref={ringsRef}>
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[3.2, 0.008, 8, 128]} />
          <meshBasicMaterial color="#5EEAD4" transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 1.4, Math.PI / 4, 0]}>
          <torusGeometry args={[3.6, 0.005, 8, 128]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[0, Math.PI / 3, Math.PI / 5]}>
          <torusGeometry args={[4.0, 0.005, 8, 128]} />
          <meshBasicMaterial color="#FF3D7F" transparent opacity={0.25} />
        </mesh>
      </group>
    </group>
  )
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 1500
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.04
      ref.current.rotation.x = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#5EEAD4"
        size={0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  )
}

interface NeuralCoreProps {
  intensity?: number
  className?: string
  interactive?: boolean
}

export function NeuralCore({
  intensity = 1,
  className = "",
  interactive = true,
}: NeuralCoreProps) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#5EEAD4" />
          <pointLight position={[-10, -10, -5]} intensity={1.2} color="#FF3D7F" />
          <pointLight position={[0, 5, -8]} intensity={0.8} color="#7C3AED" />

          {interactive ? (
            <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
              <CoreMesh intensity={intensity} />
            </Float>
          ) : (
            <CoreMesh intensity={intensity} />
          )}

          <ParticleField />

          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={1.2}
              luminanceThreshold={0.18}
              luminanceSmoothing={0.85}
              mipmapBlur
              radius={0.85}
            />
            <ChromaticAberration
              offset={new THREE.Vector2(0.0018, 0.0018)}
              radialModulation={false}
              modulationOffset={0}
            />
            <Noise
              premultiply
              blendFunction={BlendFunction.SOFT_LIGHT}
              opacity={0.18}
            />
            <Vignette eskil={false} offset={0.18} darkness={0.65} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
