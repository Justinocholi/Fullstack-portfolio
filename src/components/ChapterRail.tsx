import { useEffect, useState } from 'react'
import { STORY_SCENES } from '../data/story'
import { subscribeSceneState } from '../lib/scrollStory'

export default function ChapterRail() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    return subscribeSceneState(idx => setActiveIndex(idx))
  }, [])

  const jumpTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <aside className="chapter-rail" aria-label="Story chapters">
      {STORY_SCENES.map((scene, idx) => (
        <button
          key={scene.id}
          type="button"
          className={`chapter-rail-btn ${idx === activeIndex ? 'active' : ''}`}
          aria-label={`Jump to ${scene.index}: ${scene.title}`}
          onClick={() => jumpTo(scene.id)}
        >
          <span className="chapter-rail-label">
            {scene.index} {scene.shortLabel}
          </span>
          <span className="chapter-rail-bar" aria-hidden="true" />
        </button>
      ))}
    </aside>
  )
}
