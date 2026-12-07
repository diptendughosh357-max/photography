import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EnquirySection } from '../components/EnquirySection'
import { PageIntro } from '../components/PageIntro'
import { Reveal } from '../components/Reveal'
import { usePageMetadata } from '../lib/usePageMetadata'

export function ContactPage() {
  usePageMetadata({
    title: 'Contact — FRAAME IT | Diptendu Ghosh',
    description: 'Verified contact and location information for Diptendu Ghosh of FRAAME IT, based in Chinsurah, West Bengal, India.',
    image: '/images/photos/documentary-04.webp',
  })

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={<>Start with a <span className="italic text-bone/55">conversation.</span></>}
        description="For enquiries about FRAAME IT or Diptendu Ghosh’s photography, please use the channel through which you received this portfolio."
      />

      <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12" aria-labelledby="verified-contact-title">
        <div className="grid border-y border-bone/12 lg:grid-cols-12">
          <Reveal className="border-b border-bone/12 py-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:py-16 lg:pr-16">
            <MapPin aria-hidden="true" className="h-7 w-7 text-orange" strokeWidth={1.2} />
            <h2 id="verified-contact-title" className="mt-8 text-[0.64rem] uppercase tracking-[0.2em] text-bone/55">Verified location</h2>
            <p className="mt-4 font-display text-[clamp(2.8rem,5vw,5.2rem)] leading-[1.02]">Chinsurah,<br />West Bengal, India.</p>
            <p className="mt-6 text-sm leading-7 text-bone/55">Diptendu Ghosh · FRAAME IT</p>
          </Reveal>

          <Reveal className="py-10 lg:col-span-5 lg:py-16 lg:pl-16" delay={0.08}>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Every thoughtful frame begins with <span className="italic text-bone/50">a conversation.</span></h2>
            <p className="mt-7 text-base leading-8 text-bone/60">
              Whether you have a photography idea, a question about FRAAME IT, or a story you would like to discuss, your message is welcome.
            </p>
            <p className="mt-5 text-base leading-8 text-bone/60">
              Use the enquiry form below to prepare your note, then send it through the channel where you received this portfolio.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link to="/gallery" className="group inline-flex min-h-12 items-center justify-center gap-4 bg-bone px-5 text-[0.64rem] font-semibold uppercase tracking-[0.15em] text-basalt transition-colors hover:bg-orange">
                View gallery <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/about" className="inline-flex min-h-12 items-center justify-center border border-bone/25 px-5 text-[0.64rem] font-semibold uppercase tracking-[0.15em] text-bone transition-colors hover:border-orange hover:text-orange">
                About Diptendu
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <EnquirySection />
    </>
  )
}
