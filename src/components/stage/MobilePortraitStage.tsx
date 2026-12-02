import { useEffect, useRef } from 'react'
import { sampleCameraKeyframes, scrollTelemetry } from '../../lib/scrollStory'
import { audioTelemetry, studioAudio } from '../../lib/audioEngine'

interface MobilePortraitStageProps {
  reducedMotion: boolean
}

/**
 * Lightweight 9:16 portrait stage for mobile viewports and WebGL/reduced-motion fallbacks.
 * Never loads desktop Three.js bundles on mobile devices (Astra 02-mobile-refinement.md §5).
 */
export default function MobilePortraitStage({ reducedMotion }: MobilePortraitStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let lastFrame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 79) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: 0.9 + (i % 3) * 0.55,
      speed: 0.00018 + (i % 5) * 0.00005
    }))

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw)
      // Cap at ~30fps on mobile for battery and smooth thumb scrolling
      if (now - lastFrame < 32) return
      lastFrame = now

      const w = window.innerWidth
      const h = window.innerHeight
      const sampled = sampleCameraKeyframes(scrollTelemetry.progress)
      studioAudio.sampleSpectrum()

      ctx.clearRect(0, 0, w, h)

      // Atmospheric subtle horizon glow aligned to current scene
      const [r, g, b] = sampled.rgb
      const grad = ctx.createRadialGradient(
        w * 0.5,
        h * (0.38 - scrollTelemetry.progress * 0.12),
        10,
        w * 0.5,
        h * 0.42,
        Math.max(w, h) * 0.65
      )
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.14 + sampled.studioWarmth * 0.08 + audioTelemetry.energy * 0.14})`)
      grad.addColorStop(1, 'rgba(6, 7, 9, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      // Gentle depth particles
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i]
        const yNorm = (pt.y - now * pt.speed * 0.15 - scrollTelemetry.progress * 0.4 + 10) % 1
        const px = pt.x * w
        const py = yNorm * h
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.28)`
        ctx.beginPath()
        ctx.arc(px, py, pt.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background:
          'radial-gradient(circle at 50% 24%, rgba(125, 211, 252, 0.08), rgba(6, 7, 9, 0.96) 62%), #060709'
      }}
    >
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: '100%', display: 'block' }}
        />
      )}
    </div>
  )
}
