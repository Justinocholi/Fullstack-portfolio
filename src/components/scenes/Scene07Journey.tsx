import { motion } from 'framer-motion'
import { FUTURE_VECTORS } from '../../data/story'

interface Scene07JourneyProps {
  reducedMotion: boolean
}

export default function Scene07Journey({ reducedMotion }: Scene07JourneyProps) {
  return (
    <section id="scene-07" className="scene-section scene-anchor">
      <div className="scene-container">
        <header className="scene-header">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> 07 / The Journey Ahead
          </p>
          <h2 className="scene-title">
            Curiosity in motion across <span className="serif-italic">emerging systems</span>
          </h2>
          <p className="scene-lead">
            Rather than claiming finished mastery everywhere, these are the technical frontiers I am actively studying, testing, and building toward.
          </p>
        </header>

        <div className="journey-grid">
          {FUTURE_VECTORS.map((vector, idx) => (
            <motion.article
              key={vector.id}
              className="arch-panel journey-card"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--accent-steel)',
                    marginBottom: '0.6rem'
                  }}
                >
                  EXPLORATION {vector.index}
                </div>
                <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.65rem' }}>{vector.area}</h3>
                <p className="serif-italic" style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                  &ldquo;{vector.question}&rdquo;
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                  {vector.direction}
                </p>
              </div>

              <div
                style={{
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--border-hairline)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)'
                }}
              >
                {vector.grounding}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
