import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMetadata } from '../lib/usePageMetadata'

export function NotFoundPage() {
  usePageMetadata({
    title: 'Page not found — FRAAME IT',
    description: 'The requested FRAAME IT page could not be found. Return home or explore the photography gallery.',
  })

  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-center px-5 pb-20 pt-36 sm:px-8 lg:px-12">
      <p className="text-[0.64rem] uppercase tracking-[0.22em] text-orange">404 · Outside the frame</p>
      <h1 className="mt-7 max-w-5xl font-display text-[clamp(4rem,10vw,10rem)] leading-[0.85] tracking-[-0.04em]">This page is<br /><span className="italic text-bone/50">out of view.</span></h1>
      <p className="mt-8 max-w-xl text-base leading-8 text-bone/55">The address may be incomplete or the page may have moved. The complete gallery and all fourteen genre routes remain available.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/" className="group inline-flex min-h-12 items-center gap-3 border border-bone/25 px-6 text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-orange hover:text-orange">
          <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Home
        </Link>
        <Link to="/gallery" className="group inline-flex min-h-12 items-center gap-4 bg-bone px-6 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-basalt transition-colors hover:bg-orange">
          Explore gallery <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
