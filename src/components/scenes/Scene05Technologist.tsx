import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TECH_DOMAINS } from '../../data/story'

interface Scene05TechnologistProps {
  reducedMotion: boolean
}

export default function Scene05Technologist({ reducedMotion }: Scene05TechnologistProps) {
  const [activeId, setActiveId] = useState(TECH_DOMAINS[0].id)
  const activeDomain = TECH_DOMAINS.find(d => d.id === activeId) ?? TECH_DOMAINS[0]

  return (
    <section id="scene-05" className="scene-section scene-anchor">
      <div className="scene-container">
        <header className="scene-header">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> 05 / The Technologist
          </p>
          <h2 className="scene-title">
            A deliberate stack built for <span className="serif-italic">clarity &amp; longevity</span>
          </h2>
          <p className="scene-lead">
            Rather than collecting logos, every tool in my engineering environment serves clean architecture, fast interfaces, secure data access, and expressive user interaction.
          </p>
        </header>

        <div className="tech-env-grid">
          <div className="tech-domain-tabs" role="tablist" aria-label="Technical capability domains">
            {TECH_DOMAINS.map(domain => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={domain.id === activeId}
                className={`tech-domain-tab ${domain.id === activeId ? 'active' : ''}`}
                onClick={() => setActiveId(domain.id)}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: domain.id === activeId ? 'var(--accent-steel)' : 'var(--text-muted)',
                    marginBottom: '0.25rem'
                  }}
                >
                  LAYER {domain.index}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 600 }}>
                  {domain.label}
                </div>
              </button>
            ))}
          </div>

          <div className="arch-panel tech-domain-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--accent-steel)'
                    }}
                  >
                    ACTIVE SYSTEM LAYER · {activeDomain.index}
                  </span>
                  <h3 style={{ fontSize: 'var(--text-2xl)', marginTop: '0.35rem', marginBottom: '0.6rem' }}>
                    {activeDomain.label}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{activeDomain.summary}</p>
                </div>

                <div className="tech-matrix-nodes">
                  {activeDomain.stack.map(item => (
                    <div key={item} className="tech-node">
                      {item}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)'
                  }}
                >
                  {activeDomain.practiceNote}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
