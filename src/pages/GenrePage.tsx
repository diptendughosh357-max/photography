import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Lightbox } from '../components/Lightbox'
import { PhotoGrid } from '../components/PhotoGrid'
import { Reveal } from '../components/Reveal'
import { genres, getGenre } from '../data/genres'
import { getPhoto, getPhotosForGenre } from '../data/photos'
import { usePageMetadata } from '../lib/usePageMetadata'
import { NotFoundPage } from './NotFoundPage'

export function GenrePage() {
  const { slug } = useParams<{ slug: string }>()
  const genre = getGenre(slug)
  const [activePhoto, setActivePhoto] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()
  const genrePhotos = useMemo(
    () => (genre ? getPhotosForGenre(genre.slug) : []),
    [genre],
  )
  const cover = genre ? getPhoto(genre.coverId)! : getPhoto('landscape-01')!
  const genreIndex = genre ? genres.findIndex((item) => item.slug === genre.slug) : -1
  const previousGenre = genreIndex >= 0 ? genres[(genreIndex - 1 + genres.length) % genres.length] : null
  const nextGenre = genreIndex >= 0 ? genres[(genreIndex + 1) % genres.length] : null

  usePageMetadata({
    title: genre ? `${genre.title} Photography — FRAAME IT` : 'Gallery not found — FRAAME IT',
    description: genre
      ? `${genre.description} Explore the ${genre.title} demonstration gallery on FRAAME IT, the photography portfolio of Diptendu Ghosh.`
      : 'The requested photography genre gallery could not be found.',
    image: cover.src,
  })

  if (!genre) return <NotFoundPage />

  return (
    <>
      <section className="relative flex min-h-[82svh] items-end overflow-hidden" aria-labelledby="genre-title">
        <motion.img
          src={cover.src}
          alt={`${cover.alt} — temporary ${genre.title} demonstration cover`}
          width={cover.width}
          height={cover.height}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduceMotion ? false : { scale: 1.08, clipPath: 'inset(0 0 18% 0)' }}
          animate={{ scale: 1, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,11,0.6)_0%,rgba(5,9,11,0.12)_35%,rgba(5,9,11,0.92)_100%)]" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-14 pt-36 sm:px-8 sm:pb-20 lg:px-12">
          <motion.nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-[0.61rem] uppercase tracking-[0.16em] text-bone/55"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Link to="/gallery" className="transition-colors hover:text-orange">Gallery</Link>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <span aria-current="page" className="text-bone/85">{genre.title}</span>
          </motion.nav>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <motion.div
              className="lg:col-span-8"
              initial={reduceMotion ? false : { opacity: 0, y: 55 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-4 text-[0.63rem] uppercase tracking-[0.2em] text-orange">Genre <span className="font-mono">{String(genre.order).padStart(2, '0')}</span></p>
              <h1 id="genre-title" className="font-display text-[clamp(3rem,11vw,11rem)] leading-[0.88] tracking-[-0.04em]">{genre.title}</h1>
            </motion.div>
            <motion.p
              className="max-w-md text-sm leading-7 text-bone/65 lg:col-span-4 lg:pb-2"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4 }}
            >
              {genre.description}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12" aria-label={`${genre.title} photographs`}>
        <Reveal>
          <div className="mb-12 grid gap-7 border-b border-bone/12 pb-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-orange">The {genre.title} edit</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Frames in this perspective</h2>
            </div>
          </div>
        </Reveal>
        <PhotoGrid photos={genrePhotos} onOpen={setActivePhoto} compact eagerCount={0} showGenre={false} />
      </section>

      <nav aria-label="Adjacent genre galleries" className="grid border-y border-bone/12 md:grid-cols-2">
        {previousGenre && (
          <Link to={`/gallery/${previousGenre.slug}`} className="group flex min-h-40 items-center gap-5 border-b border-bone/12 px-5 py-8 transition-colors hover:bg-bone/[0.025] sm:px-8 md:border-b-0 md:border-r lg:px-12">
            <ArrowLeft aria-hidden="true" className="h-5 w-5 shrink-0 text-orange transition-transform group-hover:-translate-x-1" strokeWidth={1.3} />
            <span>
              <span className="block text-[0.58rem] uppercase tracking-[0.18em] text-bone/50">Previous genre</span>
              <span className="mt-2 block font-display text-3xl sm:text-4xl">{previousGenre.title}</span>
            </span>
          </Link>
        )}
        {nextGenre && (
          <Link to={`/gallery/${nextGenre.slug}`} className="group flex min-h-40 items-center justify-end gap-5 px-5 py-8 text-right transition-colors hover:bg-bone/[0.025] sm:px-8 lg:px-12">
            <span>
              <span className="block text-[0.58rem] uppercase tracking-[0.18em] text-bone/50">Next genre</span>
              <span className="mt-2 block font-display text-3xl sm:text-4xl">{nextGenre.title}</span>
            </span>
            <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-orange transition-transform group-hover:translate-x-1" strokeWidth={1.3} />
          </Link>
        )}
      </nav>

      <AnimatePresence>
        {activePhoto !== null && (
          <Lightbox
            photos={genrePhotos}
            index={activePhoto}
            onIndexChange={setActivePhoto}
            onClose={() => setActivePhoto(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
