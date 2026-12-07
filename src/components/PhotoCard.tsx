import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import type { Photo } from '../data/photos'
import { getGenreTitle } from '../data/genres'

interface PhotoCardProps {
  photo: Photo
  onOpen: () => void
  eager?: boolean
  className?: string
  showGenre?: boolean
  animationIndex?: number
  sizes?: string
}

export function PhotoCard({ photo, onOpen, eager = false, className = '', showGenre = true, animationIndex = 0, sizes = '(max-width: 639px) 100vw, (max-width: 1099px) 50vw, 34vw' }: PhotoCardProps) {
  const [loaded, setLoaded] = useState(false)
  const reduceMotion = useReducedMotion()
  const thumbnailWidth = Math.min(photo.width, 720)
  const srcSet = photo.width > thumbnailWidth
    ? `${photo.thumbnail} ${thumbnailWidth}w, ${photo.src} ${photo.width}w`
    : undefined

  return (
    <motion.figure
      className={`group break-inside-avoid ${className}`}
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay: Math.min(animationIndex * 0.045, 0.24), ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="block w-full cursor-zoom-in text-left"
        aria-label={`View ${photo.title} in the full-screen image viewer`}
      >
        <span className="relative block overflow-hidden bg-[#11191D]" style={{ aspectRatio: photo.aspectRatio }}>
          <img
            src={photo.thumbnail}
            srcSet={srcSet}
            sizes={sizes}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-contain transition-[opacity,transform] duration-700 group-hover:scale-[1.018] ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <span className="absolute left-3 top-3 bg-basalt/75 px-2 py-1 text-[0.55rem] font-medium uppercase tracking-[0.16em] text-bone/75 backdrop-blur-sm">Demo</span>
          <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center bg-basalt/80 text-bone opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <Maximize2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.4} />
          </span>
        </span>
      </button>
      <figcaption className="mt-3 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-medium tracking-wide text-bone/85">{photo.title}</h3>
          {showGenre && <p className="mt-1 text-[0.63rem] uppercase tracking-[0.16em] text-bone/50">{getGenreTitle(photo.genre)}</p>}
        </div>
        <span aria-hidden="true" className="mt-1 h-1 w-1 shrink-0 rounded-full bg-orange/70" />
      </figcaption>
    </motion.figure>
  )
}
