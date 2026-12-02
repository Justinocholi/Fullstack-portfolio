import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Disc3, ShieldCheck, Layers } from 'lucide-react'
import { SEO } from '../components/SEO'
import { profile } from '../data/profile'
import { STORY_SCENES } from '../data/story'

const paletteTokens = [
  { name: 'Void Obsidian', token: '--bg-void', hex: '#060709', role: 'Primary 3D canvas backdrop' },
  { name: 'Charcoal Surface', token: '--bg-surface', hex: '#0d0f14', role: 'Elevated structural cards' },
  { name: 'Titanium Ink', token: '--text-primary', hex: '#f4f5f7', role: 'Primary editorial typography' },
  { name: 'Muted Silver', token: '--text-secondary', hex: '#a1a8b5', role: 'Long-form narrative copy' },
  { name: 'Architectural Steel', token: '--accent-steel', hex: '#7dd3fc', role: 'Restrained telemetry & focus' },
  { name: 'Live Telemetry', token: '--accent-live', hex: '#34d399', role: 'Live platform status' },
  { name: 'Studio Amber', token: '--studio-amber', hex: '#f59e0b', role: 'Scene 06 creative sound atmosphere' }
]

export default function StyleTile() {
  return (
    <div
      style={{
        paddingTop: 'calc(var(--nav-height) + 3rem)',
        paddingBottom: '6rem',
        paddingInline: 'clamp(1.25rem, 5vw, 4rem)',
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}
    >
      <SEO
        title="Design System & Astra Style Tile"
        description="Live token-backed style tile, visual story map, and scroll pacing specification for Joshua Ocholi."
        pathname="/style-tile"
      />

      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--text-secondary)',
          marginBottom: '2rem'
        }}
      >
        <ArrowLeft size={15} /> Back to Immersive Experience
      </Link>

      <header style={{ borderBottom: '1px solid var(--border-hairline)', paddingBottom: '2rem', marginBottom: '3rem' }}>
        <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>
          <span className="eyebrow-dot" /> Astra Design Board &amp; Live Tokens
        </p>
        <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: '0.75rem' }}>
          Joshua Ocholi <span className="serif-italic">Visual System</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '64ch' }}>
          Token-driven identity board built directly from <code>src/styles/tokens.css</code> and aligned with the{' '}
          <code>gpt-6-astra-10k-websites</code> desktop and mobile build architecture.
        </p>
      </header>

      {/* Brand Mark & Typography */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}
      >
        <div className="arch-panel" style={{ padding: '2rem' }}>
          <span className="eyebrow" style={{ marginBottom: '1.25rem' }}>Brand Monogram &amp; Identity</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                border: '1px solid var(--border-strong)',
                display: 'grid',
                placeItems: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '1.25rem',
                letterSpacing: '-0.04em',
                background: 'rgba(255,255,255,0.04)'
              }}
            >
              JO
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 600 }}>
                {profile.name}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                {profile.location} • {profile.education.degree} {profile.education.field}
              </div>
            </div>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{profile.statement}</p>
        </div>

        <div className="arch-panel" style={{ padding: '2rem' }}>
          <span className="eyebrow" style={{ marginBottom: '1.25rem' }}>Typography Pairings</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                DISPLAY • SPACE GROTESK + INSTRUMENT SERIF
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600 }}>
                Technology. <span className="serif-italic">Creativity.</span>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                BODY • INTER
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                Legible editorial copy anchored with calm line-height and clean negative space.
              </p>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                TELEMETRY • JETBRAINS MONO
              </div>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--accent-steel)' }}>
                SCENE 01 / 08 • PROGRESS 0.00 → 1.00
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Color Tokens */}
      <section style={{ marginBottom: '3rem' }}>
        <span className="eyebrow" style={{ marginBottom: '1rem' }}>Color Tokens</span>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: '1rem'
          }}
        >
          {paletteTokens.map(swatch => (
            <div key={swatch.token} className="arch-panel" style={{ padding: '1rem' }}>
              <div
                style={{
                  height: 54,
                  borderRadius: 'var(--radius-sm)',
                  background: swatch.hex,
                  border: '1px solid var(--border-default)',
                  marginBottom: '0.8rem'
                }}
              />
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{swatch.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-steel)' }}>
                {swatch.hex} • {swatch.token}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>{swatch.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Controls & Component Specimens */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3.5rem'
        }}
      >
        <div className="arch-panel" style={{ padding: '2rem' }}>
          <span className="eyebrow" style={{ marginBottom: '1.25rem' }}>Buttons &amp; Interactive Surfaces</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.5rem' }}>
            <button type="button" className="btn-arch btn-arch-primary">
              Primary Action <ArrowUpRight size={16} />
            </button>
            <button type="button" className="btn-arch btn-arch-ghost">
              Secondary Ghost
            </button>
            <button type="button" className="btn-arch btn-arch-amber">
              <Disc3 size={16} /> Studio Trigger
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                border: '1px solid var(--border-default)',
                color: 'var(--text-secondary)'
              }}
            >
              TypeScript
            </span>
            <span
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                background: 'var(--accent-live-dim)',
                color: 'var(--accent-live)',
                border: '1px solid rgba(52,211,153,0.28)'
              }}
            >
              Live Production
            </span>
          </div>
        </div>

        <div className="arch-panel" style={{ padding: '2rem' }}>
          <span className="eyebrow" style={{ marginBottom: '1.25rem' }}>Imagery &amp; Atmosphere Direction</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <img
                src={profile.heroPhotoUrl}
                alt={profile.name}
                style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
              />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                <Layers size={12} style={{ display: 'inline', marginRight: 4 }} />
                Hero Portrait (Authentic)
              </div>
            </div>
            <div>
              <img
                src={profile.leadershipPhotoUrl}
                alt={`${profile.name} CTO portrait`}
                style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
              />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                <ShieldCheck size={12} style={{ display: 'inline', marginRight: 4 }} />
                CTO Monochrome Portrait
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Astra Visual Story & Scroll Pacing Table */}
      <section className="arch-panel" style={{ padding: '2rem', overflowX: 'auto' }}>
        <span className="eyebrow" style={{ marginBottom: '1rem' }}>Astra Visual Story &amp; Piecewise Scroll Pacing</span>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 640 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-default)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <th style={{ padding: '0.85rem 0.75rem' }}>Scene</th>
              <th style={{ padding: '0.85rem 0.75rem' }}>Visual story</th>
              <th style={{ padding: '0.85rem 0.75rem' }}>Website copy</th>
              <th style={{ padding: '0.85rem 0.75rem' }}>Pacing</th>
            </tr>
          </thead>
          <tbody>
            {STORY_SCENES.map(s => (
              <tr key={s.id} style={{ borderBottom: '1px solid var(--border-hairline)', fontSize: 'var(--text-sm)' }}>
                <td style={{ padding: '0.9rem 0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {s.index} — {s.title}
                </td>
                <td style={{ padding: '0.9rem 0.75rem', color: 'var(--text-secondary)' }}>{s.visualStory}</td>
                <td style={{ padding: '0.9rem 0.75rem', color: 'var(--text-primary)' }}>{s.websiteCopy}</td>
                <td style={{ padding: '0.9rem 0.75rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-steel)' }}>
                  {s.scrollRangeLabel}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
