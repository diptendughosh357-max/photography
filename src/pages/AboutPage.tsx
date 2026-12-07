import { ArrowRight, MapPin, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { Reveal } from '../components/Reveal'
import { getPhoto } from '../data/photos'
import { photographer } from '../data/site'
import { usePageMetadata } from '../lib/usePageMetadata'

export function AboutPage() {
  const interlude = getPhoto('architecture-03')!
  const closingImage = getPhoto('night-03')!

  usePageMetadata({
    title: 'About Diptendu Ghosh — FRAAME IT',
    description: 'Meet Diptendu Ghosh, a photographer from Chinsurah, West Bengal, India. His journey began in 2020 with a Redmi 9 and continues with the iQOO Z9 5G.',
    image: interlude.src,
  })

  return (
    <>
      <PageIntro
        eyebrow="The photographer"
        title={<>Diptendu <span className="italic text-bone/55">Ghosh.</span></>}
        description="Chinsurah, West Bengal, India · Photography journey since 2020"
      >
        <p className="max-w-xl font-display text-3xl leading-tight text-bone/85 sm:text-4xl">
          “{photographer.tagline}”
        </p>
      </PageIntro>

      <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12" aria-labelledby="about-story-title">
        <div className="grid gap-12 border-t border-bone/12 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <Reveal className="lg:col-span-4">
            <p className="text-[0.64rem] uppercase tracking-[0.2em] text-orange">FRAAME IT / The idea</p>
            <h2 id="about-story-title" className="mt-5 font-display text-4xl leading-[1.03] sm:text-5xl">
              Every frame holds a story. Every moment deserves a perspective.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.08}>
            <p className="text-lg leading-9 text-bone/75">
              Diptendu Ghosh is a photographer from Chinsurah, West Bengal, India. His photography journey began in 2020 with a Redmi 9. He currently photographs with an iQOO Z9 5G.
            </p>
            <p className="mt-6 text-base leading-8 text-bone/60">
              FRAAME IT brings his personal philosophy into focus: every frame holds a story, and every moment deserves a perspective. It is a simple way of describing the relationship between what is seen and how it is framed.
            </p>
            <p className="mt-6 text-base leading-8 text-bone/60">
              The portfolio makes room for fourteen genres, from Portrait and Fashion to Documentary, Macro and Night. Different subjects offer different ways of seeing, while the tagline remains constant: “Seeing the world, one frame at a time.”
            </p>
          </Reveal>
        </div>
      </section>

      <Reveal className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <figure>
          <div className="overflow-hidden bg-[#11191D]" style={{ aspectRatio: interlude.aspectRatio }}>
            <img
              src={interlude.src}
              alt={`${interlude.alt} — temporary demonstration image`}
              width={interlude.width}
              height={interlude.height}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-1 text-[0.61rem] uppercase leading-5 tracking-[0.14em] text-bone/50 sm:flex-row sm:justify-between">
            <span>{interlude.title} · Architectural study</span>
          </figcaption>
        </figure>
      </Reveal>

      <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40" aria-labelledby="journey-title">
        <Reveal>
          <p className="text-[0.64rem] uppercase tracking-[0.22em] text-orange">The creative journey</p>
          <h2 id="journey-title" className="mt-5 max-w-4xl font-display text-[clamp(3.2rem,6vw,6rem)] leading-[0.94]">From the first frame<br /><span className="italic text-bone/55">to the present device.</span></h2>
        </Reveal>

        <div className="mt-14 grid border-t border-bone/12 md:grid-cols-3">
          <Reveal className="border-b border-bone/12 py-8 md:border-b-0 md:border-r md:pr-8" delay={0.04}>
            <p className="font-mono text-7xl text-bone">2020</p>
            <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.17em] text-orange">The journey begins</h3>
            <p className="mt-4 text-sm leading-7 text-bone/55">Diptendu Ghosh’s photography journey started in 2020.</p>
          </Reveal>
          <Reveal className="border-b border-bone/12 py-8 md:border-b-0 md:border-r md:px-8" delay={0.08}>
            <Smartphone aria-hidden="true" className="h-8 w-8 text-orange" strokeWidth={1.2} />
            <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.17em] text-bone/55">First device</h3>
            <p className="mt-3 font-display text-4xl">Redmi 9</p>
            <p className="mt-4 text-sm leading-7 text-bone/55">The device with which the journey began.</p>
          </Reveal>
          <Reveal className="py-8 md:pl-8" delay={0.12}>
            <Smartphone aria-hidden="true" className="h-8 w-8 text-orange" strokeWidth={1.2} />
            <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.17em] text-bone/55">Current device</h3>
            <p className="mt-3 font-display text-4xl">iQOO Z9 5G</p>
            <p className="mt-4 text-sm leading-7 text-bone/55">The device Diptendu currently uses for photography.</p>
          </Reveal>
        </div>

        <Reveal className="mt-14 grid gap-8 border-t border-bone/12 pt-10 lg:grid-cols-12" delay={0.06}>
          <div className="flex items-start gap-3 lg:col-span-4">
            <MapPin aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-orange" strokeWidth={1.3} />
            <div>
              <h3 className="text-[0.62rem] uppercase tracking-[0.18em] text-bone/55">Based in</h3>
              <p className="mt-2 text-base text-bone/85">Chinsurah, West Bengal, India</p>
            </div>
          </div>
          <p className="max-w-2xl text-base leading-8 text-bone/60 lg:col-span-7 lg:col-start-6">
            The journey that started with a Redmi 9 continues today with the iQOO Z9 5G. The device has changed; the intention expressed by FRAAME IT remains the same—to see the world, one frame at a time.
          </p>
        </Reveal>
      </section>

      <section className="relative min-h-[65svh] overflow-hidden" aria-label="Closing philosophy">
        <img
          src={closingImage.src}
          alt={`${closingImage.alt} — temporary demonstration image`}
          width={closingImage.width}
          height={closingImage.height}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-basalt/65" />
        <Reveal className="relative z-10 mx-auto flex min-h-[65svh] max-w-[1600px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12">
          <blockquote className="mt-6 max-w-5xl font-display text-[clamp(3rem,6.5vw,6.8rem)] leading-[0.95]">
            “{photographer.philosophy}”
          </blockquote>
          <Link to="/gallery" className="group mt-9 inline-flex min-h-12 items-center gap-4 bg-bone px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-basalt transition-colors hover:bg-orange">
            Explore the gallery <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

    </>
  )
}
