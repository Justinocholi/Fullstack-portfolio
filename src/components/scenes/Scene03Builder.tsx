import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { projects } from '../../data/projects'
import { GithubIcon } from '../icons/BrandIcons'
import type { Project } from '../../data/types'

gsap.registerPlugin(ScrollTrigger)

interface Scene03BuilderProps {
  isMobile: boolean
  reducedMotion: boolean
}

function ProjectShowcaseCard({ project, idx, total }: { project: Project; idx: number; total: number }) {
  const isRepoOnly = !project.liveUrl

  return (
    <article className="builder-slide">
      <div className="builder-media">
        {project.image && (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            width={1440}
            height={900}
          />
        )}
      </div>

      <div className="builder-content">
        <div className="builder-status-row">
          <span className={`status-badge ${isRepoOnly ? 'repo' : ''}`}>
            {project.status || 'Verified Build'}
          </span>
          <span>
            {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span>{project.category}</span>
        </div>

        <h3 style={{ fontSize: 'var(--text-2xl)' }}>{project.title}</h3>

        <p className="builder-detail-block">
          <strong>Overview:</strong> {project.description}
        </p>

        {project.challenge && (
          <p className="builder-detail-block">
            <strong>Problem solved:</strong> {project.challenge}
          </p>
        )}

        {project.contribution && (
          <p className="builder-detail-block">
            <strong>Contribution ({project.role}):</strong> {project.contribution}
          </p>
        )}

        <div className="builder-tech-list">
          {project.technologies.map(tech => (
            <span key={tech} className="builder-tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="builder-actions">
          <Link to={`/work/${project.slug}`} className="btn-arch btn-arch-primary">
            Case Study <ArrowRight size={15} />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-arch btn-arch-ghost"
            >
              Visit Live <ExternalLink size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-arch btn-arch-ghost"
            >
              <GithubIcon size={15} /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Scene03Builder({ isMobile, reducedMotion }: Scene03BuilderProps) {
  const featured = projects.filter(p => p.featured)
  const archive = projects.filter(p => !p.featured)

  const pinSectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [showArchive, setShowArchive] = useState(false)

  useEffect(() => {
    if (isMobile || reducedMotion) return
    const sectionEl = pinSectionRef.current
    const trackEl = trackRef.current
    if (!sectionEl || !trackEl) return

    const ctx = gsap.context(() => {
      const getTravel = () => Math.max(0, trackEl.scrollWidth - window.innerWidth + 64)

      gsap.to(trackEl, {
        x: () => -getTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => `+=${Math.max(900, getTravel() * 1.1)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: self => {
            const idx = Math.min(
              featured.length - 1,
              Math.floor(self.progress * featured.length)
            )
            setActiveSlideIndex(idx)
          }
        }
      })
    }, pinSectionRef)

    return () => {
      ctx.revert()
    }
  }, [isMobile, reducedMotion, featured.length])

  return (
    <section id="scene-03" className="scene-anchor" style={{ position: 'relative' }}>
      <div ref={pinSectionRef} className="builder-pinned-wrapper">
        <div className="builder-top-bar">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" /> 03 / The Builder
            </p>
            <h2 className="scene-title" style={{ marginBottom: '0.45rem' }}>
              Products shipped for <span className="serif-italic">real users</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '58ch', fontSize: 'var(--text-base)' }}>
              {isMobile || reducedMotion
                ? 'Verified marketplaces, learning management systems, web platforms, and browser-native creative software.'
                : 'Scroll to glide horizontally across flagship platforms, full-stack systems, and creative engineering builds.'}
            </p>
          </div>

          {!isMobile && !reducedMotion && (
            <div className="builder-counter">
              SHOWCASE {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
              {String(featured.length).padStart(2, '0')}
            </div>
          )}
        </div>

        <div ref={trackRef} className="builder-track">
          {featured.map((project, idx) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              idx={idx}
              total={featured.length}
            />
          ))}
        </div>
      </div>

      {/* Expandable verified engineering archive */}
      <div className="builder-archive-wrap">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-hairline)'
          }}
        >
          <div>
            <span className="eyebrow">Additional Verified Builds ({archive.length})</span>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginTop: '0.25rem' }}>
              TaskFlow Nova, Insightly Analytics Nova, and Nova News App.
            </p>
          </div>
          <button
            type="button"
            className="btn-arch btn-arch-ghost"
            onClick={() => setShowArchive(prev => !prev)}
            aria-expanded={showArchive}
          >
            {showArchive ? (
              <>
                Hide Archive <ChevronUp size={16} />
              </>
            ) : (
              <>
                Inspect Additional Builds <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>

        {showArchive && (
          <div className="builder-archive-grid">
            {archive.map(item => (
              <article key={item.id} className="arch-panel archive-card">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    className="archive-card-thumb"
                    loading="lazy"
                  />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h3 style={{ fontSize: 'var(--text-lg)' }}>{item.title}</h3>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {item.year}
                  </span>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
                <div className="builder-tech-list">
                  {item.technologies.map(t => (
                    <span key={t} className="builder-tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="builder-actions" style={{ marginTop: 'auto' }}>
                  <Link to={`/work/${item.slug}`} className="btn-arch btn-arch-ghost">
                    Case Study
                  </Link>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-arch btn-arch-ghost"
                    >
                      Live <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
