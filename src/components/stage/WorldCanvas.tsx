import { Component, lazy, Suspense, type ReactNode } from 'react'
import { useViewportProfile } from '../../lib/useViewportProfile'
import MobilePortraitStage from './MobilePortraitStage'

const WorldScene3D = lazy(() => import('./WorldScene3D'))

interface BoundaryState {
  hasError: boolean
}

class StageErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

export default function WorldCanvas() {
  const { isMobile, reducedMotion, canUseWebGL } = useViewportProfile()
  const fallback = <MobilePortraitStage reducedMotion={reducedMotion} />

  // Mobile, reduced-motion, or non-WebGL browsers strictly skip loading desktop 3D payload
  if (isMobile || reducedMotion || !canUseWebGL) {
    return fallback
  }

  return (
    <StageErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <WorldScene3D />
      </Suspense>
    </StageErrorBoundary>
  )
}
