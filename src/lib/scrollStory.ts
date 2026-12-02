/**
 * Piecewise Scroll Story Engine (aligned with Astra 01-desktop-build.md)
 * Maps continuous scroll progress [0..1] across 8 scenes + transition curves
 * with zero React re-renders per scroll frame.
 */

export interface CameraKeyframe {
  progress: number
  position: [number, number, number]
  target: [number, number, number]
  accentHex: string
  studioWarmth: number
  constellationMix: number
  blueprintMix: number
  matrixMix: number
  audioMix: number
  horizonMix: number
}

export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  {
    // Scene 01: The Introduction
    progress: 0.0,
    position: [0, 0.2, 8.2],
    target: [0, 0.05, 0],
    accentHex: '#7dd3fc',
    studioWarmth: 0,
    constellationMix: 0.2,
    blueprintMix: 0,
    matrixMix: 0,
    audioMix: 0,
    horizonMix: 0
  },
  {
    // Transition Beat -> Scene 02: Beyond the Code
    progress: 0.16,
    position: [1.6, 0.5, 6.2],
    target: [-0.2, 0.1, 0],
    accentHex: '#93c5fd',
    studioWarmth: 0,
    constellationMix: 1,
    blueprintMix: 0,
    matrixMix: 0,
    audioMix: 0,
    horizonMix: 0
  },
  {
    // Scene 03: The Builder (Pinned Gallery Stage)
    progress: 0.36,
    position: [-1.2, -0.35, 7.0],
    target: [0.4, -0.1, 0],
    accentHex: '#67e8f9',
    studioWarmth: 0,
    constellationMix: 0.25,
    blueprintMix: 0.35,
    matrixMix: 0.2,
    audioMix: 0,
    horizonMix: 0
  },
  {
    // Scene 04: Leadership & Entrepreneurship
    progress: 0.56,
    position: [2.1, 0.9, 6.6],
    target: [0, 0.25, 0],
    accentHex: '#cbd5e1',
    studioWarmth: 0.08,
    constellationMix: 0,
    blueprintMix: 1,
    matrixMix: 0.25,
    audioMix: 0,
    horizonMix: 0
  },
  {
    // Scene 05: The Technologist
    progress: 0.7,
    position: [-0.4, 1.4, 6.8],
    target: [0, 0, 0],
    accentHex: '#38bdf8',
    studioWarmth: 0,
    constellationMix: 0,
    blueprintMix: 0.2,
    matrixMix: 1,
    audioMix: 0,
    horizonMix: 0
  },
  {
    // Scene 06: The Creative Side (Munchild / badboi Abaga Studio)
    progress: 0.82,
    position: [0.3, -0.2, 5.8],
    target: [0, 0, 0],
    accentHex: '#f59e0b',
    studioWarmth: 1,
    constellationMix: 0,
    blueprintMix: 0,
    matrixMix: 0,
    audioMix: 1,
    horizonMix: 0
  },
  {
    // Scene 07: The Journey Ahead
    progress: 0.92,
    position: [0, 0.4, 7.6],
    target: [0, 0.2, -4],
    accentHex: '#7dd3fc',
    studioWarmth: 0,
    constellationMix: 0.2,
    blueprintMix: 0,
    matrixMix: 0.15,
    audioMix: 0,
    horizonMix: 1
  },
  {
    // Scene 08: Let's Connect
    progress: 1.0,
    position: [0, 0.1, 8.8],
    target: [0, 0, 0],
    accentHex: '#e2e8f0',
    studioWarmth: 0,
    constellationMix: 0.15,
    blueprintMix: 0,
    matrixMix: 0,
    audioMix: 0,
    horizonMix: 0.75
  }
]

export const scrollTelemetry = {
  progress: 0,
  velocity: 0,
  activeSceneIndex: 0,
  activeDimensionIndex: 0,
  pointerX: 0,
  pointerY: 0,
  builderProgress: 0
}

type SceneSubscriber = (sceneIndex: number, progress: number) => void
const sceneListeners = new Set<SceneSubscriber>()

export function subscribeSceneState(listener: SceneSubscriber): () => void {
  sceneListeners.add(listener)
  return () => sceneListeners.delete(listener)
}

export function setActiveDimension(idx: number) {
  scrollTelemetry.activeDimensionIndex = idx
}

export function setPointerParallax(x: number, y: number) {
  scrollTelemetry.pointerX = x
  scrollTelemetry.pointerY = y
}

export function publishSceneProgress(progress: number, activeSceneIndex: number) {
  scrollTelemetry.progress = clamp(progress, 0, 1)
  if (scrollTelemetry.activeSceneIndex !== activeSceneIndex) {
    scrollTelemetry.activeSceneIndex = activeSceneIndex
    sceneListeners.forEach(fn => fn(activeSceneIndex, scrollTelemetry.progress))
  }
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val))
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function smoothstep(t: number): number {
  const c = clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

export function mapRange(value: number, inMin: number, inMax: number): number {
  if (inMax === inMin) return 0
  return clamp((value - inMin) / (inMax - inMin), 0, 1)
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

export interface SampledStageState {
  position: [number, number, number]
  target: [number, number, number]
  rgb: [number, number, number]
  studioWarmth: number
  constellationMix: number
  blueprintMix: number
  matrixMix: number
  audioMix: number
  horizonMix: number
}

export function sampleCameraKeyframes(rawProgress: number): SampledStageState {
  const p = clamp(rawProgress, 0, 1)
  let prev = CAMERA_KEYFRAMES[0]
  let next = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1]

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (p >= CAMERA_KEYFRAMES[i].progress && p <= CAMERA_KEYFRAMES[i + 1].progress) {
      prev = CAMERA_KEYFRAMES[i]
      next = CAMERA_KEYFRAMES[i + 1]
      break
    }
  }

  const localT = smoothstep(mapRange(p, prev.progress, next.progress))
  const c1 = hexToRgb(prev.accentHex)
  const c2 = hexToRgb(next.accentHex)

  return {
    position: [
      lerp(prev.position[0], next.position[0], localT),
      lerp(prev.position[1], next.position[1], localT),
      lerp(prev.position[2], next.position[2], localT)
    ],
    target: [
      lerp(prev.target[0], next.target[0], localT),
      lerp(prev.target[1], next.target[1], localT),
      lerp(prev.target[2], next.target[2], localT)
    ],
    rgb: [
      Math.round(lerp(c1[0], c2[0], localT)),
      Math.round(lerp(c1[1], c2[1], localT)),
      Math.round(lerp(c1[2], c2[2], localT))
    ],
    studioWarmth: lerp(prev.studioWarmth, next.studioWarmth, localT),
    constellationMix: lerp(prev.constellationMix, next.constellationMix, localT),
    blueprintMix: lerp(prev.blueprintMix, next.blueprintMix, localT),
    matrixMix: lerp(prev.matrixMix, next.matrixMix, localT),
    audioMix: lerp(prev.audioMix, next.audioMix, localT),
    horizonMix: lerp(prev.horizonMix, next.horizonMix, localT)
  }
}
