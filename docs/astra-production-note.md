# Astra Build & Mobile Refinement Production Note

This redesign incorporates the architecture and workflow of **Barty-Bart/gpt-6-astra-10k-websites** (`prompts/01-desktop-build.md` and `prompts/02-mobile-refinement.md`):

## 1. Astra Alignment & Technical Adaptation
- **Capability Gap Disclosure**: The Astra repository prompts rely on **Higgsfield MCP** to generate bespoke AI video clips extracted via `ffmpeg` into scrubbed WebP image sequences. Because Higgsfield MCP is not connected in this host environment, we preserved the existing **React 19 + TypeScript + Vite 7** architecture and built an interactive **Three.js / React Three Fiber (`WorldScene3D.tsx`) + GSAP ScrollTrigger + Lenis** piecewise stage engine (`src/lib/scrollStory.ts`), paired with a **Web Audio API** (`src/lib/audioEngine.ts`) reactive visualizer for authentic `.mp3` studio tracks.
- **Live Style Tile (`/style-tile`)**: Implemented at `src/pages/StyleTile.tsx` directly from `src/styles/tokens.css`, documenting the brand monogram, obsidian/titanium/amber color palette, typography hierarchy, interactive button specimens, verified portraits, and the 8-scene **Visual Story & Scroll Pacing** specification.
- **Decoupled Motion & Semantic HTML**: `WorldCanvas` renders behind (`z-index: 0`) crisp, selectable, keyboard-accessible semantic HTML chapters (`z-index: 2`). Native forward/backward scroll works without scroll hijacking.

## 2. Mobile Refinement (`02-mobile-refinement.md`)
- **Persistent Mobile Header**: Fixed top navigation (`src/components/Navbar.tsx`) mounted outside GSAP pinned containers (`z-index: 1000`), respecting `env(safe-area-inset-top)`, `44x44px` minimum touch targets, accessible drawer focus management, Escape-to-close, and `scroll-margin-top` anchor offsets.
- **Viewport-Branched Rendering**: `WorldCanvas.tsx` uses `React.lazy` for `WorldScene3D.tsx`. Mobile viewports (`< 960px`), reduced-motion users, and non-WebGL contexts never fetch or execute desktop Three.js bundles; instead they render `MobilePortraitStage.tsx` (lightweight 30fps-capped portrait canvas or static CSS backdrop).
- **Mobile Story Composition**: Scene 03 (*The Builder*) switches from horizontal GSAP scroll pinning on desktop to a vertical, zero-overflow editorial stack on phones.

## 3. Verified Data & Editing Guide
All editable personal identity, verified roles, projects, experience, and media assets live in strongly typed modules inside `src/data/`:
- `src/data/profile.ts` — Positioning, bio, education, authentic portrait paths (`/top.webp`, `/joshua-cto.jpg`, `/bottom.webp`), and contact links.
- `src/data/projects.ts` — Featured and archived projects (`ThriftLink`, `EduPulse LMS`, `Delverse Technologies`, `AI Vocal Studio`, `Blockchain Voting Platform`, `TaskFlow Nova`, `Insightly Analytics Nova`, `Nova News App`).
- `src/data/story.ts` — 8-scene storyboard metadata, *Beyond the Code* 7 dimensions, leadership stages, technologist layers, *Munchild / badboi Abaga* studio notes, and *Journey Ahead* vectors.
- `src/data/media.ts` — Original `.mp3` tracks, cover artwork, and YouTube studio sessions.
