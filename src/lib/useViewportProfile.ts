import { useEffect, useState } from 'react'

export interface ViewportProfile {
  isMobile: boolean
  reducedMotion: boolean
  canUseWebGL: boolean
}

function detectWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export function useViewportProfile(): ViewportProfile {
  const [profile, setProfile] = useState<ViewportProfile>(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, reducedMotion: false, canUseWebGL: false }
    }
    return {
      isMobile: window.matchMedia('(max-width: 959px)').matches,
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      canUseWebGL: detectWebGL()
    }
  })

  useEffect(() => {
    const mobileMql = window.matchMedia('(max-width: 959px)')
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => {
      setProfile(prev => ({
        isMobile: mobileMql.matches,
        reducedMotion: motionMql.matches,
        canUseWebGL: prev.canUseWebGL || detectWebGL()
      }))
    }

    mobileMql.addEventListener('change', sync)
    motionMql.addEventListener('change', sync)
    return () => {
      mobileMql.removeEventListener('change', sync)
      motionMql.removeEventListener('change', sync)
    }
  }, [])

  return profile
}
