import type { Photo } from '../data/photos'
import { PhotoCard } from './PhotoCard'

interface PhotoGridProps {
  photos: Photo[]
  onOpen: (index: number) => void
  compact?: boolean
  eagerCount?: number
  showGenre?: boolean
}

export function PhotoGrid({ photos, onOpen, compact = false, eagerCount = 2, showGenre = true }: PhotoGridProps) {
  return (
    <div className={`masonry-grid ${compact ? 'masonry-grid--two' : ''}`}>
      {photos.map((photo, index) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          onOpen={() => onOpen(index)}
          eager={index < eagerCount}
          showGenre={showGenre}
          animationIndex={index}
          sizes={compact ? '(max-width: 639px) 100vw, 50vw' : undefined}
          className="mb-9 md:mb-12"
        />
      ))}
    </div>
  )
}
