import { useState, type FormEvent } from 'react'
import { ArrowRight, ChevronDown, Mail } from 'lucide-react'
import { genres } from '../data/genres'
import { Reveal } from './Reveal'

const initialForm = { name: '', email: '', details: '', message: '' }

export function EnquirySection() {
  const [form, setForm] = useState(initialForm)

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const openEnquiryInMail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = `FRAAME IT — ${form.details} photography enquiry`
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCategory / genre: ${form.details}\n\nMessage:\n${form.message}`
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const inputClass = 'mt-3 min-h-13 w-full border border-bone/20 bg-basalt/60 px-4 py-3.5 text-base text-bone outline-none transition-colors placeholder:text-bone/35 hover:border-bone/35 focus:border-orange'
  const labelClass = 'text-[0.64rem] font-medium uppercase tracking-[0.17em] text-bone/60'

  return (
    <section className="bg-[#080D10] py-24 sm:py-32 lg:py-40" aria-labelledby="enquiry-title">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <Reveal className="lg:col-span-5">
          <p className="mb-5 text-[0.64rem] uppercase tracking-[0.22em] text-orange">Photography enquiries</p>
          <h2 id="enquiry-title" className="font-display text-[clamp(3.6rem,7vw,7rem)] leading-[0.9] tracking-[-0.035em]">
            Tell me what you have <span className="italic text-bone/55">in mind.</span>
          </h2>
          <p className="mt-8 max-w-md text-sm leading-7 text-bone/55">
            Share your details, choose a photography category or genre, and turn your message into a ready-to-send email.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.08}>
          <form onSubmit={openEnquiryInMail} className="border-t border-bone/15 pt-8">
            <div className="grid gap-7 sm:grid-cols-2">
              <label className={labelClass}>
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  placeholder="Your name"
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="Your email address"
                  className={inputClass}
                />
              </label>
            </div>
            <label className={`${labelClass} relative mt-7 block`}>
              Enquiry details
              <select
                name="details"
                required
                value={form.details}
                onChange={(event) => updateField('details', event.target.value)}
                className={`${inputClass} cursor-pointer appearance-none pr-12`}
              >
                <option value="" disabled>Select a category / genre</option>
                {genres.map((genre) => (
                  <option key={genre.slug} value={genre.title} className="bg-basalt text-bone">{genre.title}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 text-orange" strokeWidth={1.5} />
            </label>
            <label className={`${labelClass} mt-7 block`}>
              Message
              <textarea
                name="message"
                required
                rows={6}
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
                placeholder="Tell me more about what you would like to discuss"
                className={`${inputClass} min-h-40 resize-y`}
              />
            </label>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="submit" className="group inline-flex min-h-12 items-center gap-4 bg-bone px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-basalt transition-colors hover:bg-orange">
                <Mail aria-hidden="true" className="h-4 w-4" />
                Open in mail
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => setForm(initialForm)}
                className="min-h-12 border border-bone/20 px-5 text-[0.64rem] font-medium uppercase tracking-[0.15em] text-bone/70 transition-colors hover:border-orange hover:text-orange"
              >
                Clear form
              </button>
            </div>
            <p className="mt-5 text-xs leading-6 text-bone/55">
              Your email app will open with the enquiry filled in. Add Diptendu’s email address from the channel where you received this portfolio, then send.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
