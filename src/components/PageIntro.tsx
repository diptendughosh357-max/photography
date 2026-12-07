import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface PageIntroProps {
  eyebrow: string
  title: ReactNode
  description?: string
  children?: ReactNode
}

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-14 pt-36 sm:px-8 sm:pb-20 sm:pt-44 lg:px-12">
      <Reveal>
        <p className="mb-6 flex items-center gap-3 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-bone/50">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-orange" />
          {eyebrow}
        </p>
        <h1 className="max-w-6xl font-display text-[clamp(3.6rem,9vw,8.8rem)] leading-[0.9] tracking-[-0.035em] text-bone">{title}</h1>
        {description && <p className="mt-8 max-w-2xl text-base leading-8 text-bone/60 sm:text-lg">{description}</p>}
        {children && <div className="mt-8 max-w-2xl">{children}</div>}
      </Reveal>
    </section>
  )
}
