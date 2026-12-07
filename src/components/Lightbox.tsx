import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react'
import type { Photo } from '../data/photos'
import { getGenreTitle } from '../data/genres'

interface LightboxProps {
  photos: Photo[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

export function Lightbox({ photos, index, onIndexChange, onClose }: LightboxProps) {
  const photo = photos[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const [loadedId, setLoadedId] = useState<string | null>(null)
  const loaded = loadedId === photo?.id

  const previous = () => onIndexChange((index - 1 + photos.length) % photos.length)
  const next = () => onIndexChange((index + 1) % photos.length)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'Tab' && dialogRef.current) {
        const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'))
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  useEffect(() => {
    if (photos.length < 2) return
    const adjacent = [photos[(index + 1) % photos.length], photos[(index - 1 + photos.length) % photos.length]]
    adjacent.forEach((item) => {
      const image = new Image()
      image.src = item.src
    })
  }, [index, photos])

  if (!photo) return null

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-[100] flex h-dvh flex-col bg-[#05080A] text-bone"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      onTouchStart={(event) => {
        const touch = event.changedTouches[0]
        touchStart.current = { x: touch.clientX, y: touch.clientY }
      }}
      onTouchEnd={(event) => {
        if (!touchStart.current) return
        const touch = event.changedTouches[0]
        const deltaX = touch.clientX - touchStart.current.x
        const deltaY = touch.clientY - touchStart.current.y
        if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
          if (deltaX > 0) previous()
          else next()
        }
        touchStart.current = null
      }}
    >
      <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-bone/10 px-4 sm:px-7">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-bone/55">FRAAME IT · Demo viewer</p>
          <p className="mt-1 font-mono text-xs tabular-nums text-bone/70" aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</p>
        </div>
        <div className="flex items-center gap-2">
          <p className="mr-4 hidden text-[0.6rem] uppercase tracking-[0.15em] text-bone/50 lg:block">Use ← → to navigate · Esc to close</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center border border-bone/20 text-bone transition-colors hover:border-orange hover:text-orange"
            aria-label="Close image viewer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1" style={{ touchAction: 'pan-y' }}>
        <div className="absolute inset-0 flex items-center justify-center px-14 py-5 sm:px-20 sm:py-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              onLoad={() => setLoadedId(photo.id)}
              className={`max-h-full max-w-full object-contain transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.995 }}
              transition={{ duration: 0.25 }}
              draggable={false}
            />
          </AnimatePresence>
          {!loaded && <p className="absolute text-xs uppercase tracking-[0.18em] text-bone/55">Loading frame…</p>}
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bone/15 bg-basalt/55 text-bone backdrop-blur-sm transition-colors hover:border-orange hover:text-orange sm:left-5"
              aria-label={`Previous photograph: ${photos[(index - 1 + photos.length) % photos.length].title}`}
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bone/15 bg-basalt/55 text-bone backdrop-blur-sm transition-colors hover:border-orange hover:text-orange sm:right-5"
              aria-label={`Next photograph: ${photos[(index + 1) % photos.length].title}`}
            >
              <ArrowRight className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </>
        )}
      </div>

      <div className="max-h-[42dvh] shrink-0 overflow-y-auto border-t border-bone/10 px-5 py-4 sm:px-7 sm:py-5">
        <div className="mx-auto grid max-w-[1400px] gap-3 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <h2 id="lightbox-title" className="font-display text-2xl leading-tight text-bone sm:text-3xl">{photo.title}</h2>
            <p className="mt-1 text-[0.61rem] uppercase tracking-[0.16em] text-orange">{getGenreTitle(photo.genre)}</p>
          </div>
          <div className="md:col-span-5">
            {photo.caption && <p className="text-xs leading-6 text-bone/60 sm:text-sm">{photo.caption}</p>}
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.65rem] text-bone/55">
              {photo.location && <span>{photo.location}</span>}
              {photo.date && <time>{photo.date}</time>}
              {photo.device && <span>{photo.device}</span>}
            </div>
          </div>
          <div className="text-[0.62rem] leading-5 text-bone/50 md:col-span-3 md:text-right">
            <p>{photo.demo.kind} demo · Not Diptendu Ghosh’s original work</p>
            {photo.demo.credit && <p className="mt-1">Pexels photographer: {photo.demo.credit}</p>}
            {photo.demo.sourceUrl && (
              <a href={photo.demo.sourceUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-bone/65 transition-colors hover:text-orange">
                View stock source <ExternalLink aria-hidden="true" className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>,
    document.body,
  )
}
