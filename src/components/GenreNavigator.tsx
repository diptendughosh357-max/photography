import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { genres } from '../data/genres'
import { getPhoto } from '../data/photos'

export function GenreNavigator() {
  const [activeSlug, setActiveSlug] = useState(genres[0].slug)
  const activeGenre = genres.find((genre) => genre.slug === activeSlug) ?? genres[0]
  const activeCover = getPhoto(activeGenre.coverId)!

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <nav aria-label="Photography genres" className="lg:col-span-7">
        <ul className="border-t border-bone/12">
          {genres.map((genre) => {
            const cover = getPhoto(genre.coverId)!
            return (
              <li key={genre.slug} className="border-b border-bone/12">
                <Link
                  to={`/gallery/${genre.slug}`}
                  onMouseEnter={() => setActiveSlug(genre.slug)}
                  onFocus={() => setActiveSlug(genre.slug)}
                  className="group flex items-center gap-4 py-4 sm:gap-6 sm:py-5"
                >
                  <span className="w-7 shrink-0 font-mono text-[0.6rem] tabular-nums tracking-[0.12em] text-bone/50 transition-colors group-hover:text-orange">
                    {String(genre.order).padStart(2, '0')}
                  </span>
                  <img
                    src={cover.thumbnail}
                    alt=""
                    width={cover.width}
                    height={cover.height}
                    loading="lazy"
                    className="h-14 w-16 shrink-0 object-cover lg:hidden"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.75rem] leading-none text-bone/85 transition-colors group-hover:text-bone sm:text-4xl">{genre.title}</span>
                    <span className="mt-2 hidden max-w-lg text-xs leading-5 text-bone/50 sm:block lg:hidden xl:block">{genre.description}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-bone/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange" strokeWidth={1.3} />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="relative h-[65vh] min-h-[480px] overflow-hidden bg-[#11191D]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={activeCover.id}
                src={activeCover.src}
                alt={activeCover.alt}
                width={activeCover.width}
                height={activeCover.height}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-basalt/85 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="text-[0.6rem] uppercase tracking-[0.18em] text-orange">Temporary demo cover</p>
              <p className="mt-2 font-display text-4xl">{activeGenre.title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
