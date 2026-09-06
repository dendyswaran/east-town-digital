"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false })

export function WebGLBackdrop() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div data-webgl className="pointer-events-none fixed inset-0 z-0 bg-canvas" aria-hidden>
      {mounted ? <SceneCanvas /> : null}
    </div>
  )
}
