import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, Pause, SkipBack, SkipForward, Volume2, ArrowUpRight, Disc3 } from 'lucide-react'
import { CREATIVE_PROFILE } from '../../data/story'
import { mediaContent } from '../../data/media'
import { studioAudio, type AudioSnapshot } from '../../lib/audioEngine'

interface Scene06CreativeProps {
  reducedMotion: boolean
}

function formatClock(sec: number): string {
  if (!sec || Number.isNaN(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function Scene06Creative({ reducedMotion }: Scene06CreativeProps) {
  const [snap, setSnap] = useState<AudioSnapshot>(() => studioAudio.getSnapshot())
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const binsRef = useRef<Float32Array>(new Float32Array(44))

  useEffect(() => {
    return studioAudio.subscribe(setSnap)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const drawFrame = (now: number) => {
      const w = canvas.clientWidth || 320
      const h = canvas.clientHeight || 120
      const bins = binsRef.current
      studioAudio.sampleSpectrum(bins)

      ctx.clearRect(0, 0, w, h)

      // Center reference line
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.16)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, h / 2)
      ctx.lineTo(w, h / 2)
      ctx.stroke()

      const barCount = bins.length
      const slot = w / barCount
      const barWidth = Math.max(2, slot * 0.56)

      for (let i = 0; i < barCount; i++) {
        const activeAmp = snap.isPlaying ? bins[i] : 0
        const idleWave = reducedMotion
          ? 0.18 + Math.sin(i * 0.45) * 0.1
          : 0.14 + Math.sin(now * 0.0022 + i * 0.35) * 0.09
        const amp = Math.max(activeAmp, idleWave)
        const barHeight = Math.max(6, amp * (h * 0.78))
        const x = i * slot + (slot - barWidth) / 2
        const y = (h - barHeight) / 2

        ctx.fillStyle = snap.isPlaying
          ? `rgba(245, 158, 11, ${0.42 + activeAmp * 0.58})`
          : 'rgba(245, 158, 11, 0.32)'
        ctx.beginPath()
        ctx.roundRect(x, y, barWidth, barHeight, 3)
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    if (reducedMotion) {
      drawFrame(0)
    } else {
      rafId = requestAnimationFrame(drawFrame)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [snap.isPlaying, reducedMotion])

  const tracks = mediaContent.audioTracks
  const currentTrack = tracks[snap.currentTrackIndex] ?? tracks[0]

  return (
    <section id="scene-06" className="scene-section scene-studio scene-anchor">
      <div className="scene-container">
        <header className="scene-header">
          <p className="eyebrow" style={{ color: '#fbbf24' }}>
            <span className="eyebrow-dot" style={{ background: '#f59e0b' }} /> 06 / The Creative Side
          </p>
          <h2 className="scene-title">
            Inside the studio as{' '}
            <span className="serif-italic" style={{ color: '#fbbf24' }}>
              Munchild
            </span>
          </h2>
          <p className="scene-lead">
            Also known as <strong style={{ color: 'var(--text-primary)' }}>badboi Abaga</strong> — exploring vocal layering, sound design, and AI-assisted audio production inside FL Studio and BandLab.
          </p>
        </header>

        <div className="studio-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.75 }}>
              {CREATIVE_PROFILE.narrative}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.75 }}>
              {CREATIVE_PROFILE.bridgeNote}
            </p>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: '#fbbf24',
                  marginBottom: '0.65rem'
                }}
              >
                PRODUCTION ENVIRONMENT &amp; SONIC CRAFT
              </div>
              <div className="dimension-anchors">
                {[...CREATIVE_PROFILE.dawTools, ...CREATIVE_PROFILE.disciplines].map(item => (
                  <span
                    key={item}
                    className="anchor-chip"
                    style={{ borderColor: 'rgba(245, 158, 11, 0.25)', color: '#fde68a' }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="studio-artwork-row">
              <div className="studio-art-card">
                <img src="/ill-be-fine.webp" alt="I'll Be Fine cover artwork — Munchild aka Badboi Abaga" loading="lazy" />
                <div style={{ padding: '0.7rem 0.85rem', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  I&apos;ll Be Fine · Cover Study
                </div>
              </div>
              <div className="studio-art-card">
                <img src="/do-you.webp" alt="Do You cover artwork — Munchild aka Badboi Abaga" loading="lazy" />
                <div style={{ padding: '0.7rem 0.85rem', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  Do You · Visual Concept
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Sound-Reactive Studio Deck */}
          <div className="studio-deck">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                color: '#fbbf24'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Disc3 size={15} /> STUDIO MONITOR · WEB AUDIO DSP
              </span>
              <span>{snap.isPlaying ? 'LIVE SIGNAL' : 'STANDBY'}</span>
            </div>

            <canvas
              ref={canvasRef}
              className="studio-visualizer-canvas"
              aria-label="Live audio spectrum visualization"
            />

            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.2rem' }}>{currentTrack.title}</h3>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#fcd34d' }}>
                {currentTrack.artist}
              </p>
              {currentTrack.note && (
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  {currentTrack.note}
                </p>
              )}
            </div>

            <div>
              <input
                type="range"
                min={0}
                max={snap.duration || currentTrack.duration || 100}
                value={snap.currentTime}
                onChange={e => studioAudio.seek(parseFloat(e.target.value))}
                aria-label={`Seek position in ${currentTrack.title}`}
                style={{ width: '100%', accentColor: '#f59e0b', cursor: 'pointer' }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.25rem'
                }}
              >
                <span>{formatClock(snap.currentTime)}</span>
                <span>{formatClock(snap.duration)}</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                marginTop: '1rem',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn-arch btn-arch-ghost"
                  style={{ minWidth: 44, padding: '0 0.75rem' }}
                  aria-label="Previous track"
                  onClick={() => studioAudio.prevTrack()}
                >
                  <SkipBack size={16} />
                </button>
                <button
                  type="button"
                  className="btn-arch btn-arch-amber"
                  style={{ minWidth: 112 }}
                  aria-label={snap.isPlaying ? 'Pause track' : 'Play track'}
                  onClick={() => void studioAudio.togglePlay()}
                >
                  {snap.isPlaying ? <Pause size={16} /> : <Play size={16} />}
                  {snap.isPlaying ? 'Pause' : 'Listen'}
                </button>
                <button
                  type="button"
                  className="btn-arch btn-arch-ghost"
                  style={{ minWidth: 44, padding: '0 0.75rem' }}
                  aria-label="Next track"
                  onClick={() => studioAudio.nextTrack()}
                >
                  <SkipForward size={16} />
                </button>
              </div>

              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--text-secondary)',
                  fontSize: '0.75rem'
                }}
              >
                <Volume2 size={15} />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={snap.volume}
                  onChange={e => studioAudio.setVolume(parseFloat(e.target.value))}
                  aria-label="Studio monitor volume"
                  style={{ width: 82, accentColor: '#f59e0b', cursor: 'pointer' }}
                />
              </label>
            </div>

            {snap.error && (
              <p role="status" style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#fca5a5' }}>
                {snap.error}
              </p>
            )}

            <div className="studio-track-list" aria-label="Original tracks">
              {tracks.map((track, idx) => (
                <button
                  key={track.url}
                  type="button"
                  className={`studio-track-item ${idx === snap.currentTrackIndex ? 'active' : ''}`}
                  onClick={() => void studioAudio.playTrack(idx)}
                >
                  <div>
                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text-primary)' }}>
                      {track.title}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {track.artist}
                    </div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#fbbf24' }}>
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </div>

            <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <Link
                to="/lab"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: '#fbbf24'
                }}
              >
                Explore Studio Sessions &amp; Visual Lab <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
