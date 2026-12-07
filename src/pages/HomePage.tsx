import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GenreNavigator } from '../components/GenreNavigator'
import { Reveal } from '../components/Reveal'
import { getPhoto } from '../data/photos'
import { verifiedStats } from '../data/site'
import { usePageMetadata } from '../lib/usePageMetadata'

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.035, 1.18])
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const hero = getPhoto('travel-01')!

  usePageMetadata({
    title: 'FRAAME IT — Diptendu Ghosh | Photography Portfolio',
    description: 'FRAAME IT is the personal photography portfolio of Diptendu Ghosh from Chinsurah, West Bengal, India. Seeing the world, one frame at a time.',
    image: hero.src,
  })

  const lineVariants = {
    hidden: { y: '115%' },
    show: { y: '0%', transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] as const } },
  }

  return (
    <>
      <section ref={heroRef} className="relative min-h-[100svh] overflow-hidden bg-basalt" aria-labelledby="home-hero-title">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={hero.src}
            alt="Scenic boat on the Yamuna River in Mathura, India — temporary demonstration hero image"
            width={hero.width}
            height={hero.height}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
            style={reduceMotion ? undefined : { scale: imageScale, y: imageY }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,11,0.52)_0%,rgba(5,9,11,0.08)_35%,rgba(5,9,11,0.38)_62%,rgba(5,9,11,0.94)_100%)]" />
          <div className="absolute inset-0 bg-basalt/15" />
        </motion.div>

        <motion.div
          className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24"
          style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <motion.div
            initial={reduceMotion ? undefined : 'hidden'}
            animate={reduceMotion ? undefined : 'show'}
            variants={{ show: { transition: { staggerChildren: 0.11, delayChildren: 0.4 } } }}
          >
            <div className="overflow-hidden">
              <motion.p variants={lineVariants} className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.63rem] font-medium uppercase tracking-[0.2em] text-bone/70">
                <span className="text-bone">FRAAME IT</span>
                <span aria-hidden="true" className="h-1 w-1 bg-orange" />
                <span>Diptendu Ghosh</span>
                <span className="hidden text-bone/50 sm:inline">Chinsurah, India</span>
              </motion.p>
            </div>

            <h1 id="home-hero-title" className="max-w-[1350px] font-display text-[clamp(4rem,10.4vw,10.8rem)] leading-[0.82] tracking-[-0.042em] text-bone">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={lineVariants} className="block">Seeing the world,</motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span variants={lineVariants} className="block italic text-bone/95">one frame at a time.</motion.span>
              </span>
            </h1>

            <div className="mt-9 flex flex-col gap-7 sm:mt-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="overflow-hidden">
                <motion.div variants={lineVariants} className="flex flex-wrap gap-3">
                  <Link to="/gallery" className="group inline-flex min-h-12 items-center gap-5 bg-bone px-6 text-[0.67rem] font-semibold uppercase tracking-[0.16em] text-basalt transition-colors hover:bg-orange hover:text-basalt">
                    Explore the gallery
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link to="/about" className="group inline-flex min-h-12 items-center gap-3 border border-bone/30 px-6 text-[0.67rem] font-semibold uppercase tracking-[0.16em] text-bone backdrop-blur-sm transition-colors hover:border-orange hover:text-orange">
                    About Diptendu
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>
              <div className="hidden items-center gap-3 text-[0.58rem] uppercase tracking-[0.18em] text-bone/55 sm:flex">
                <ArrowDown aria-hidden="true" className="h-4 w-4 text-orange" strokeWidth={1.3} />
                Scroll to enter
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40" aria-labelledby="introduction-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="mb-6 text-[0.64rem] uppercase tracking-[0.22em] text-orange">The perspective</p>
            <h2 id="introduction-title" className="max-w-4xl font-display text-[clamp(2.8rem,5.5vw,5.7rem)] leading-[0.98] tracking-[-0.025em] text-bone">
              Every frame holds a story. <span className="italic text-bone/55">Every moment deserves a perspective.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pt-14" delay={0.08}>
            <p className="text-base leading-8 text-bone/65">
              FRAAME IT is the personal photography portfolio of Diptendu Ghosh, based in Chinsurah, West Bengal, India. His photography journey began in 2020 with a Redmi 9 and continues today with the iQOO Z9 5G.
            </p>
            <p className="mt-5 text-base leading-8 text-bone/65">
              This space brings fourteen photography genres together around one idea: seeing the world, one frame at a time.
            </p>
            <Link to="/about" className="group mt-8 inline-flex items-center gap-3 text-[0.66rem] font-medium uppercase tracking-[0.17em] text-bone transition-colors hover:text-orange">
              Read the journey <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-orange transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-20 sm:mt-28" delay={0.1}>
          <dl className="grid grid-cols-2 border-l border-t border-bone/12 lg:grid-cols-4">
            {verifiedStats.map((stat) => (
              <div key={stat.label} className="border-b border-r border-bone/12 p-5 sm:p-7 lg:min-h-40">
                <dt className="order-2 mt-4 text-[0.59rem] uppercase leading-5 tracking-[0.16em] text-bone/50">{stat.label}</dt>
                <dd className={`leading-none text-bone ${stat.value.length > 8 ? 'font-display text-2xl sm:text-3xl' : 'font-mono text-5xl sm:text-6xl'}`}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40" aria-labelledby="genres-title">
        <Reveal>
          <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end lg:mb-16">
            <div className="md:col-span-8">
              <p className="mb-5 text-[0.64rem] uppercase tracking-[0.22em] text-orange">The collection index</p>
              <h2 id="genres-title" className="font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.9] tracking-[-0.03em]">Fourteen ways<br /><span className="italic text-bone/55">of seeing.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-bone/50 md:col-span-4">
              Move from intimate portraits to open landscapes, from quiet detail to the city after dark. Every genre has its own direct gallery URL.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <GenreNavigator />
        </Reveal>
      </section>

      <section className="border-t border-bone/10 bg-glacier/[0.035]">
        <Reveal className="mx-auto max-w-[1600px] px-5 py-24 text-center sm:px-8 sm:py-32 lg:px-12">
          <p className="text-[0.64rem] uppercase tracking-[0.22em] text-orange">FRAAME IT · Diptendu Ghosh</p>
          <h2 className="mx-auto mt-7 max-w-5xl font-display text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.03em]">
            Every moment deserves <span className="italic text-bone/55">a perspective.</span>
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/gallery" className="group inline-flex min-h-12 items-center gap-4 bg-bone px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-basalt transition-colors hover:bg-orange">
              View all frames <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/contact" className="inline-flex min-h-12 items-center border border-bone/25 px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:border-orange hover:text-orange">
              Contact
            </Link>
          </div>
        </Reveal>
      </section>

    </>
  )
}
