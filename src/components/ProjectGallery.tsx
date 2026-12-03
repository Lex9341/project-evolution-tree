import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { asset } from '../utils/media'

export function ProjectGallery({ project }: { project: Project }) {
  const shots = project.screenshots.filter((shot) => shot.src)
  const [open, setOpen] = useState<number | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (delta: number) => setOpen((current) => (current === null ? null : (current + delta + shots.length) % shots.length)),
    [shots.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close, step])

  if (shots.length === 0) return null

  const current = open === null ? undefined : shots[open]

  return (
    <section className="glass-panel project-gallery">
      <h2>
        <Images size={18} />
        Screenshots
      </h2>
      <div className={`gallery-grid ${shots.every((shot) => shot.portrait) ? 'portrait' : ''}`}>
        {shots.map((shot, index) => (
          <button className="gallery-item" key={shot.src} type="button" onClick={() => setOpen(index)}>
            <img src={asset(shot.src!)} alt={shot.title} loading="lazy" />
            <span className="gallery-caption">
              <strong>{shot.title}</strong>
              {shot.caption}
            </span>
          </button>
        ))}
      </div>

      {createPortal(
      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.figure
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={asset(current.src!)} alt={current.title} />
              <figcaption>
                <strong>{current.title}</strong> — {current.caption}
              </figcaption>
            </motion.figure>
            <button className="lightbox-btn close" type="button" aria-label="Close" onClick={close}>
              <X size={22} />
            </button>
            {shots.length > 1 && (
              <>
                <button
                  className="lightbox-btn prev"
                  type="button"
                  aria-label="Previous"
                  onClick={(event) => {
                    event.stopPropagation()
                    step(-1)
                  }}
                >
                  <ChevronLeft size={26} />
                </button>
                <button
                  className="lightbox-btn next"
                  type="button"
                  aria-label="Next"
                  onClick={(event) => {
                    event.stopPropagation()
                    step(1)
                  }}
                >
                  <ChevronRight size={26} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </section>
  )
}
