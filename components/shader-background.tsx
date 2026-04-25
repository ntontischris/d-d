"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useMemo, useEffect } from "react"
import * as THREE from "three"

/**
 * Live fluid mesh-gradient shader running fullscreen behind everything.
 * Replaces static CSS radial gradients with animated GLSL noise.
 * Mouse-reactive: gradient anchors drift toward cursor.
 */

const vert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const frag = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uMouse;
  uniform vec2  uRes;
  varying vec2  vUv;

  // simplex-ish 2D noise
  vec2 hash(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(in vec2 p) {
    const float K1 = 0.366025404;
    const float K2 = 0.211324865;
    vec2 i = floor(p + (p.x + p.y) * K1);
    vec2 a = p - i + (i.x + i.y) * K2;
    float m = step(a.y, a.x);
    vec2 o = vec2(m, 1.0 - m);
    vec2 b = a - o + K2;
    vec2 c = a - 1.0 + 2.0 * K2;
    vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
    vec3 n = h * h * h * h * vec3(
      dot(a, hash(i)),
      dot(b, hash(i + o)),
      dot(c, hash(i + 1.0))
    );
    return dot(n, vec3(70.0));
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
    vec2 p = (uv - 0.5) * aspect;

    vec2 mouse = (uMouse - 0.5) * aspect;

    float t = uTime * 0.06;

    // domain warp
    vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) + t));
    vec2 r = vec2(
      fbm(p + 4.0 * q + vec2(1.7, 9.2) + t * 1.2),
      fbm(p + 4.0 * q + vec2(8.3, 2.8) + t * 1.4)
    );
    float n = fbm(p + 4.0 * r);

    // distance fields toward mouse-reactive anchors
    vec2 a1 = vec2(-0.55,  0.40) + mouse * 0.08;
    vec2 a2 = vec2( 0.65, -0.45) - mouse * 0.10;
    vec2 a3 = vec2( 0.10,  0.10) + mouse * 0.05;

    float d1 = 1.0 - smoothstep(0.0, 1.2, length(p - a1) - 0.1 * n);
    float d2 = 1.0 - smoothstep(0.0, 1.4, length(p - a2) - 0.12 * n);
    float d3 = 1.0 - smoothstep(0.0, 1.0, length(p - a3) - 0.10 * n);

    vec3 cVoid    = vec3(0.024, 0.027, 0.051);
    vec3 cVoidHi  = vec3(0.043, 0.055, 0.102);
    vec3 cMint    = vec3(0.369, 0.918, 0.831);
    vec3 cMagenta = vec3(1.000, 0.239, 0.498);
    vec3 cViolet  = vec3(0.486, 0.227, 0.929);

    vec3 col = mix(cVoid, cVoidHi, smoothstep(0.0, 1.0, n + 0.5));
    col = mix(col, cViolet  * 0.65, d1 * 0.55);
    col = mix(col, cMint    * 0.55, d2 * 0.50);
    col = mix(col, cMagenta * 0.55, d3 * 0.42);

    // grain
    float g = fract(sin(dot(uv * uRes, vec2(12.9898, 78.233))) * 43758.5453);
    col += (g - 0.5) * 0.025;

    // vignette
    float v = smoothstep(1.4, 0.4, length(p));
    col *= v;

    gl_FragColor = vec4(col, 1.0);
  }
`

function ShaderPlane() {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(1, 1) },
    }),
    []
  )

  useFrame((state) => {
    if (!matRef.current) return
    const u = matRef.current.uniforms
    u.uTime.value = state.clock.elapsedTime
    const size = state.size
    u.uRes.value.set(size.width, size.height)
    // smooth mouse follow
    u.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x, mouseRef.current.y),
      0.04
    )
  })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth
      mouseRef.current.y = 1 - e.clientY / window.innerHeight
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vert}
        fragmentShader={frag}
      />
    </mesh>
  )
}

export function ShaderBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], near: 0, far: 1, zoom: 1 }}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 1.25]}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  )
}
