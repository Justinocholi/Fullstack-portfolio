import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WorldCanvas from './components/stage/WorldCanvas'

// Route-level code-splitting for performance
const Home = lazy(() => import('./pages/Home'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const Lab = lazy(() => import('./pages/Lab'))
const CV = lazy(() => import('./pages/CV'))
const StyleTile = lazy(() => import('./pages/StyleTile'))

function PageFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '65vh',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-sm)',
        position: 'relative',
        zIndex: 2
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: 'var(--accent-steel)',
          marginRight: 10
        }}
      />
      Loading chapter...
    </div>
  )
}

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <WorldCanvas />
      <Navbar />

      <main id="main-content" style={{ position: 'relative', zIndex: 2 }}>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/style-tile" element={<StyleTile />} />

            {/* Legacy route redirects preserved */}
            <Route path="/website" element={<Navigate to="/" replace />} />
            <Route path="/artist" element={<Navigate to="/lab" replace />} />
            <Route path="/digital" element={<Navigate to="/" replace />} />
            <Route path="/development" element={<Navigate to="/" replace />} />
            <Route path="/social" element={<Navigate to="/" replace />} />
            <Route path="/media" element={<Navigate to="/lab" replace />} />
            <Route path="/admin" element={<Navigate to="/" replace />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  )
}

export default App
