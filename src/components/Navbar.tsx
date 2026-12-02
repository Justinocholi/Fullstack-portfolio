import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { STORY_SCENES } from '../data/story'
import { subscribeSceneState } from '../lib/scrollStory'
import '../styles/navbar.css'

const DESKTOP_SECTION_LINKS = [
  { label: 'Story', hash: '#scene-01' },
  { label: 'Builder', hash: '#scene-03' },
  { label: 'Leadership', hash: '#scene-04' },
  { label: 'Stack', hash: '#scene-05' },
  { label: 'Studio', hash: '#scene-06' },
  { label: 'Connect', hash: '#scene-08' }
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const location = useLocation()
  const navigate = useNavigate()
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    return subscribeSceneState(idx => {
      setActiveSceneIndex(idx)
    })
  }, [])

  useEffect(() => {
    if (menuOpen) {
      closeBtnRef.current?.focus()
    }
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const scrollToHash = (hash: string) => {
    setMenuOpen(false)
    if (location.pathname !== '/') {
      navigate('/' + hash)
      return
    }
    const target = document.querySelector(hash)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const activeScene = STORY_SCENES[activeSceneIndex] ?? STORY_SCENES[0]
  const onHome = location.pathname === '/'

  return (
    <>
      <header className="nav-shell">
        <nav className="nav-inner" aria-label="Primary navigation">
          <NavLink to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
            <span className="nav-mark" aria-hidden="true">JO</span>
            <span className="nav-wordmark">{profile.name}</span>
          </NavLink>

          <ul className="nav-links-desktop">
            {DESKTOP_SECTION_LINKS.map(item => (
              <li key={item.hash}>
                <a
                  href={`/${item.hash}`}
                  className="nav-link-item"
                  onClick={e => {
                    e.preventDefault()
                    scrollToHash(item.hash)
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <NavLink
                to="/lab"
                className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
              >
                Lab
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cv"
                className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
              >
                CV
              </NavLink>
            </li>
          </ul>

          <div className="nav-right">
            {onHome && (
              <span className="nav-scene-pill" aria-live="polite">
                <strong>{activeScene.index}</strong>
                <span>/ 08 · {activeScene.shortLabel}</span>
              </span>
            )}
            <button
              ref={hamburgerRef}
              type="button"
              className="nav-hamburger"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer-head">
            <div className="nav-brand">
              <span className="nav-mark">JO</span>
              <span className="nav-wordmark">{profile.name}</span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="mobile-drawer-close"
              aria-label="Close navigation menu"
              onClick={() => {
                setMenuOpen(false)
                hamburgerRef.current?.focus()
              }}
            >
              <X size={20} />
            </button>
          </div>

          <div className="mobile-drawer-links">
            {STORY_SCENES.map(scene => (
              <a
                key={scene.id}
                href={`/#${scene.id}`}
                className="mobile-drawer-link"
                onClick={e => {
                  e.preventDefault()
                  scrollToHash(`#${scene.id}`)
                }}
              >
                <span>{scene.title}</span>
                <span className="idx">{scene.index}</span>
              </a>
            ))}
            <NavLink
              to="/lab"
              className="mobile-drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              <span>Creative Lab &amp; Audio</span>
              <ArrowUpRight size={16} />
            </NavLink>
            <NavLink
              to="/cv"
              className="mobile-drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              <span>Curriculum Vitae</span>
              <ArrowUpRight size={16} />
            </NavLink>
            <NavLink
              to="/style-tile"
              className="mobile-drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              <span>Design System</span>
              <ArrowUpRight size={16} />
            </NavLink>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href={`mailto:${profile.contact.email}`}
              className="btn-arch btn-arch-primary"
              style={{ width: '100%' }}
              onClick={() => setMenuOpen(false)}
            >
              {profile.contact.email}
            </a>
          </div>
        </div>
      )}
    </>
  )
}
