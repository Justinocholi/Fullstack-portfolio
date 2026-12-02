import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BEYOND_DIMENSIONS } from '../../data/story'
import { setActiveDimension } from '../../lib/scrollStory'

interface Scene02BeyondCodeProps {
  reducedMotion: boolean
}

export default function Scene02BeyondCode({ reducedMotion }: Scene02BeyondCodeProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = BEYOND_DIMENSIONS[activeIdx]

  useEffect(() => {
    setActiveDimension(activeIdx)
  }, [activeIdx])

  return (
    <section id="scene-02" className="scene-section scene-anchor">
      <div className="scene-container">
        <header className="scene-header">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> 02 / Beyond the Code
          </p>
          <h2 className="scene-title">
            Engineering rigor meets <span className="serif-italic">multi-disciplinary craft</span>
          </h2>
          <p className="scene-lead">
            Code is only one lens. My work sits across product building, emerging technology, cybersecurity foundations, entrepreneurship, and original sound design.
          </p>
        </header>

        <div className="beyond-grid">
          <div className="dimension-list" role="tablist" aria-label="Dimensions of Joshua Ocholi">
            {BEYOND_DIMENSIONS.map((dim, idx) => (
              <button
                key={dim.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`dimension-btn ${idx === activeIdx ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <span>{dim.title}</span>
                <span className="dim-index">{dim.index}</span>
              </button>
            ))}
          </div>

          <div className="arch-panel dimension-stage" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--accent-steel)'
                  }}
                >
                  <span>DIMENSION {active.index} / 07</span>
                  <span>{active.signal}</span>
                </div>

                <div>
                  <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: '0.45rem' }}>{active.title}</h3>
                  <p className="serif-italic" style={{ fontSize: '1.35rem', color: 'var(--text-secondary)' }}>
                    {active.subtitle}
                  </p>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.75 }}>
                  {active.narrative}
                </p>

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.5rem'
                    }}
                  >
                    VERIFIED ANCHORS
                  </div>
                  <div className="dimension-anchors">
                    {active.anchors.map(anchor => (
                      <span key={anchor} className="anchor-chip">
                        {anchor}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
