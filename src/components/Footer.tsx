import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { genres } from '../data/genres'
import { mainNavigation, photographer } from '../data/site'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-[#080D10]">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Brand />
            <p className="mt-7 max-w-md font-display text-3xl leading-[1.12] text-bone/90 sm:text-4xl">
              {photographer.philosophy}
            </p>
            <p className="mt-6 text-xs leading-relaxed tracking-wide text-bone/55">
              {photographer.name}<br />{photographer.location}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-[0.64rem] font-medium uppercase tracking-[0.2em] text-bone/50">Pages</h2>
              <ul className="mt-5 space-y-3.5">
                {mainNavigation.map((item) => (
                  <li key={item.to}>
                    <Link className="text-sm text-bone/70 transition-colors hover:text-orange" to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-1 sm:col-span-2">
              <h2 className="text-[0.64rem] font-medium uppercase tracking-[0.2em] text-bone/50">Genre galleries</h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3.5 min-[420px]:grid-cols-2 sm:grid-cols-2">
                {genres.map((genre) => (
                  <li key={genre.slug}>
                    <Link className="text-sm text-bone/70 transition-colors hover:text-orange" to={`/gallery/${genre.slug}`}>{genre.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-bone/10 pt-7 text-[0.66rem] leading-relaxed tracking-[0.06em] text-bone/50 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">
            Temporary demo collection: Pexels stock and AI-generated preview imagery. None of the demo photographs are represented as Diptendu Ghosh’s original work.
          </p>
          <Link to="/contact" className="group inline-flex shrink-0 items-center gap-2 uppercase tracking-[0.16em] text-bone/65 transition-colors hover:text-orange">
            Contact <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
