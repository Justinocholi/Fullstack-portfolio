import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { profile } from '../../data/profile'

interface Scene01IntroProps {
  reducedMotion: boolean
}

export default function Scene01Intro({ reducedMotion }: Scene01IntroProps) {
  const scrollToScene = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section id="scene-01" className="scene-section scene-intro scene-anchor">
      <div className="scene-container intro-grid">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="intro-positioning">{profile.role}</p>

          <h1 className="intro-name">
            JOSHUA
            <br />
            OCHOLI
          </h1>

          <p className="intro-tagline">{profile.tagline}</p>

          <p className="intro-statement">{profile.statement}</p>

          <div className="intro-actions">
            <button
              type="button"
              className="btn-arch btn-arch-primary"
              onClick={() => scrollToScene('scene-02')}
            >
              Explore the Story <ArrowDownRight size={17} />
            </button>

            <button
              type="button"
              className="btn-arch btn-arch-ghost"
              onClick={() => scrollToScene('scene-03')}
            >
              Skip to Work <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>

        <motion.div
          className="intro-aperture-wrap"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="intro-aperture-frame">
            <img
              src={profile.heroPhotoUrl}
              alt={`${profile.name} portrait`}
              width={810}
              height={670}
              fetchPriority="high"
            />
            <div className="intro-aperture-caption">
              <strong>{profile.location}</strong>
              <span>{profile.education.degree} Cybersecurity</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="scene-container intro-scroll-cue">
        <span className="scroll-pill">
          <span className="scroll-line" aria-hidden="true" />
          Scroll to navigate chapters
        </span>
        <span>01 / 08 · INTRODUCTION</span>
      </div>
    </section>
  )
}
