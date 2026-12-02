import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { profile } from '../../data/profile'
import { experience, education } from '../../data/experience'
import { LEADERSHIP_STAGES } from '../../data/story'

interface Scene04LeadershipProps {
  reducedMotion: boolean
}

export default function Scene04Leadership({ reducedMotion }: Scene04LeadershipProps) {
  return (
    <section id="scene-04" className="scene-section scene-anchor">
      <div className="scene-container">
        <header className="scene-header">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> 04 / Leadership &amp; Entrepreneurship
          </p>
          <h2 className="scene-title">
            Turning raw ideas into <span className="serif-italic">structured execution</span>
          </h2>
          <p className="scene-lead">
            Serving as Founder, CTO, and Lead Frontend Engineer means bridging user trust, technical architecture, and collaborative delivery.
          </p>
        </header>

        <div className="leadership-grid">
          <motion.div
            className="arch-panel leadership-portrait-card"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={profile.leadershipPhotoUrl}
              alt={`${profile.name} — CTO portrait`}
              className="leadership-portrait-img"
              loading="lazy"
            />

            <div className="role-list">
              {experience.map(item => (
                <div key={item.id} className="role-item">
                  <div className="role-item-period">{item.period}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <h3 style={{ fontSize: 'var(--text-base)' }}>{item.role}</h3>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.company}`}
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    {item.company} · {item.location}
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>
              ))}

              {education.map(edu => (
                <div key={edu.id} className="role-item">
                  <div className="role-item-period">Graduated {edu.year}</div>
                  <h3 style={{ fontSize: 'var(--text-base)' }}>
                    {edu.degree} in {edu.field}
                  </h3>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                    {edu.institution} · {edu.location}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="blueprint-steps">
            {LEADERSHIP_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.phase}
                className="blueprint-step"
                initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--accent-steel)',
                    marginBottom: '0.4rem'
                  }}
                >
                  {stage.phase}
                </div>
                <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>{stage.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                  {stage.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
