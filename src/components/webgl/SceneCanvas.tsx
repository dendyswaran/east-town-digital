"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { AdaptiveDpr } from "@react-three/drei"
import * as THREE from "three"
import { palette } from "@/lib/palette"
import { useScrollState } from "@/lib/scroll-state"

function makeSprite() {
  const size = 64
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (!ctx) return new THREE.Texture()
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, "rgba(255,255,255,0.9)")
  g.addColorStop(0.18, "rgba(255,255,255,0.35)")
  g.addColorStop(0.42, "rgba(255,255,255,0.08)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function mulberry(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function gauss(rand: () => number) {
  return rand() + rand() + rand() - 1.5
}

function scatterCloud(count: number, seed: number, rightBias: number) {
  const rand = mulberry(seed)
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const core = rand() < 0.7
    positions[i * 3] = gauss(rand) * (core ? 1.45 : 2.6) + rightBias
    positions[i * 3 + 1] = gauss(rand) * (core ? 1.15 : 2.0)
    positions[i * 3 + 2] = gauss(rand) * (core ? 1.35 : 2.4)
  }
  return positions
}

function Cloud({
  count,
  size,
  opacity,
  seed,
  bias,
  speed,
}: {
  count: number
  size: number
  opacity: number
  seed: number
  bias: number
  speed: number
}) {
  const ref = useRef<THREE.Points>(null)
  const sprite = useMemo(() => makeSprite(), [])
  const positions = useMemo(() => scatterCloud(count, seed, bias), [count, seed, bias])

  useEffect(() => {
    return () => sprite.dispose()
  }, [sprite])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const { storyProgress } = useScrollState.getState()
    if (!ref.current) return
    ref.current.rotation.y = t * speed + storyProgress * 0.2
    ref.current.rotation.x = Math.sin(t * 0.07) * 0.05
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={size}
        color="#f4f4f2"
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Rig() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.1)
    const { storyProgress, pageProgress } = useScrollState.getState()
    const cam = state.camera
    const z = THREE.MathUtils.lerp(5.4, 3.8, storyProgress)
    const x = THREE.MathUtils.lerp(-0.4, -0.85, storyProgress) + mouse.current.x * 0.25
    const y = 0.06 + mouse.current.y * -0.14
    const k = 1 - Math.exp(-d * 2.2)
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, x, k)
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, y, k)
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, z, k)
    cam.lookAt(1.55, 0, 0)
    const fade = 1 - THREE.MathUtils.smoothstep(pageProgress, 0.55, 0.78)
    state.gl.domElement.style.opacity = String(fade)
  })

  return null
}

function Scene({ high }: { high: boolean }) {
  return (
    <>
      <color attach="background" args={[palette.canvas]} />
      <fog attach="fog" args={[palette.canvas, 6, 14]} />
      <Cloud
        count={high ? 5200 : 1800}
        size={high ? 0.11 : 0.14}
        opacity={0.42}
        seed={11}
        bias={2.35}
        speed={0.014}
      />
      <Cloud
        count={high ? 2600 : 900}
        size={high ? 0.06 : 0.08}
        opacity={0.28}
        seed={29}
        bias={2.1}
        speed={0.009}
      />
      <Rig />
      <AdaptiveDpr />
    </>
  )
}

export default function SceneCanvas() {
  const [high, setHigh] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setReduced(motion)
    setHigh(!mobile && !motion)
  }, [])

  return (
    <Canvas
      camera={{ position: [-0.4, 0.06, 5.4], fov: 40, near: 0.1, far: 30 }}
      dpr={high ? [1, 1.75] : [1, 1.25]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      frameloop={reduced ? "never" : "always"}
      style={{ width: "100%", height: "100%" }}
    >
      <Scene high={high} />
    </Canvas>
  )
}
