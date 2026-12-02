import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import ChapterRail from '../components/ChapterRail'
import Scene01Intro from '../components/scenes/Scene01Intro'
import Scene02BeyondCode from '../components/scenes/Scene02BeyondCode'
import Scene03Builder from '../components/scenes/Scene03Builder'
import Scene04Leadership from '../components/scenes/Scene04Leadership'
import Scene05Technologist from '../components/scenes/Scene05Technologist'
import Scene06Creative from '../components/scenes/Scene06Creative'
import Scene07Journey from '../components/scenes/Scene07Journey'
import Scene08Connect from '../components/scenes/Scene08Connect'
import { STORY_SCENES } from '../data/story'
import { publishSceneProgress, setPointerParallax } from '../lib/scrollStory'
import { useViewportProfile } from '../lib/useViewportProfile'
import '../styles/scenes.css'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const { isMobile, reducedMotion } = useViewportProfile()
  const shellRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Subtle pointer parallax telemetry on desktop
    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || reducedMotion) return
      setPointerParallax(
        (e.clientX / window.innerWidth - 0.5) * 2,
        -(e.clientY / window.innerHeight - 0.5) * 2
      )
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Smooth scrolling via Lenis on desktop when motion is enabled
    let lenis: Lenis | null = null
    let tickFn: ((time: number) => void) | null = null

    if (!isMobile && !reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      })

      lenis.on('scroll', ScrollTrigger.update)

      tickFn = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(tickFn)
      gsap.ticker.lagSmoothing(0)
    }

    // Track continuous scroll progress & active chapter via ScrollTrigger
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: shellRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: self => {
          const progress = self.progress
          // Determine active scene from visible DOM positions
          let activeIdx = 0
          const threshold = window.innerHeight * 0.42
          for (let i = 0; i < STORY_SCENES.length; i++) {
            const el = document.getElementById(STORY_SCENES[i].id)
            if (el && el.getBoundingClientRect().top <= threshold) {
              activeIdx = i
            }
          }
          publishSceneProgress(progress, activeIdx)
        }
      })
    }, shellRef)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      ctx.revert()
      if (tickFn) gsap.ticker.remove(tickFn)
      lenis?.destroy()
    }
  }, [isMobile, reducedMotion])

  return (
    <div ref={shellRef} className="story-shell">
      <SEO pathname="/" />
      <ChapterRail />

      <Scene01Intro reducedMotion={reducedMotion} />
      <Scene02BeyondCode reducedMotion={reducedMotion} />
      <Scene03Builder isMobile={isMobile} reducedMotion={reducedMotion} />
      <Scene04Leadership reducedMotion={reducedMotion} />
      <Scene05Technologist reducedMotion={reducedMotion} />
      <Scene06Creative reducedMotion={reducedMotion} />
      <Scene07Journey reducedMotion={reducedMotion} />
      <Scene08Connect />
    </div>
  )
}
