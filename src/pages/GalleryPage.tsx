import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Lightbox } from '../components/Lightbox'
import { PageIntro } from '../components/PageIntro'
import { PhotoGrid } from '../components/PhotoGrid'
import { Reveal } from '../components/Reveal'
import { genres, type GenreSlug } from '../data/genres'
import { getPhoto, getPhotosForGenre, photos } from '../data/photos'
import { usePageMetadata } from '../lib/usePageMetadata'

type GalleryFilter = 'all' | GenreSlug

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('all')
  const [activePhoto, setActivePhoto] = useState<number | null>(null)
  const visiblePhotos = useMemo(
    () => (filter === 'all' ? photos : getPhotosForGenre(filter)),
    [filter],
  )

  usePageMetadata({
    title: 'Gallery — FRAAME IT | Diptendu Ghosh',
    description: 'Explore the FRAAME IT photography collection across Portrait, Fashion, Travel, Street, Landscape, Macro, Night and all fourteen genres.',
    image: getPhoto('landscape-01')!.src,
  })

  const changeFilter = (nextFilter: GalleryFilter) => {
    setActivePhoto(null)
    setFilter(nextFilter)
  }

  return (
    <>
      <PageIntro
        eyebrow="The complete collection"
        title={<>A collection of <span className="italic text-bone/55">perspectives.</span></>}
        description="Browse all fourteen genres, then open any photograph for a full-screen view."
      />

      <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12" aria-labelledby="genre-index-title">
        <Reveal>
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-bone/12 pb-6">
            <h2 id="genre-index-title" className="font-display text-4xl sm:text-5xl">Genre index</h2>
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-bone/50"><span className="font-mono">14</span> direct galleries</p>
          </div>
        </Reveal>
        <div className="masonry-grid">
          {genres.map((genre, index) => {
            const cover = getPhoto(genre.coverId)!
            return (
              <motion.article
                key={genre.slug}
                className="mb-10 break-inside-avoid"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: Math.min(index * 0.035, 0.2) }}
              >
                <Link to={`/gallery/${genre.slug}`} className="group block">
                  <div className="relative overflow-hidden bg-[#11191D]" style={{ aspectRatio: cover.aspectRatio }}>
                    <img
                      src={cover.thumbnail}
                      srcSet={cover.width > 720 ? `${cover.thumbnail} 720w, ${cover.src} ${cover.width}w` : undefined}
                      sizes="(max-width: 639px) 100vw, (max-width: 1099px) 50vw, 34vw"
                      width={cover.width}
                      height={cover.height}
                      alt={cover.alt}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.018]"
                    />
                    <span className="absolute left-3 top-3 bg-basalt/75 px-2 py-1 text-[0.55rem] uppercase tracking-[0.15em] text-bone/75">Demo cover</span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.58rem] tabular-nums tracking-[0.16em] text-orange">{String(genre.order).padStart(2, '0')}</p>
                      <h3 className="mt-1 font-display text-3xl leading-tight transition-colors group-hover:text-orange">{genre.title}</h3>
                      <p className="mt-2 max-w-md text-xs leading-6 text-bone/55">{genre.description}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="mt-2 h-5 w-5 shrink-0 text-bone/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange" strokeWidth={1.3} />
                  </div>
                </Link>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="border-t border-bone/10 bg-[#080D10] py-20 sm:py-28" aria-labelledby="all-frames-title">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="text-[0.64rem] uppercase tracking-[0.22em] text-orange">Filter the collection</p>
            <h2 id="all-frames-title" className="mt-4 font-display text-[clamp(3rem,6vw,6rem)] leading-none">All frames</h2>
          </Reveal>

          <div className="sticky top-[4.75rem] z-20 -mx-5 mt-9 overflow-x-auto border-y border-bone/10 bg-[#080D10]/95 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            <div className="flex w-max gap-2" role="group" aria-label="Filter photographs by genre">
              <button
                type="button"
                onClick={() => changeFilter('all')}
                aria-pressed={filter === 'all'}
                className={`min-h-10 border px-4 text-[0.62rem] uppercase tracking-[0.14em] transition-colors ${filter === 'all' ? 'border-orange bg-orange text-basalt' : 'border-bone/15 text-bone/55 hover:border-bone/40 hover:text-bone'}`}
              >
                All
              </button>
              {genres.map((genre) => (
                <button
                  key={genre.slug}
                  type="button"
                  onClick={() => changeFilter(genre.slug)}
                  aria-pressed={filter === genre.slug}
                  className={`min-h-10 whitespace-nowrap border px-4 text-[0.62rem] uppercase tracking-[0.14em] transition-colors ${filter === genre.slug ? 'border-orange bg-orange text-basalt' : 'border-bone/15 text-bone/55 hover:border-bone/40 hover:text-bone'}`}
                >
                  {genre.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 text-[0.62rem] uppercase tracking-[0.15em] text-bone/50">
            <p aria-live="polite">{filter === 'all' ? 'Complete demo collection' : `${genres.find((genre) => genre.slug === filter)?.title} demo selection`}</p>
            {filter !== 'all' && (
              <Link to={`/gallery/${filter}`} className="group inline-flex items-center gap-2 text-bone/70 hover:text-orange">
                Open dedicated gallery <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <motion.div
            key={filter}
            className="mt-10"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <PhotoGrid photos={visiblePhotos} onOpen={setActivePhoto} eagerCount={0} />
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activePhoto !== null && (
          <Lightbox
            photos={visiblePhotos}
            index={activePhoto}
            onIndexChange={setActivePhoto}
            onClose={() => setActivePhoto(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
