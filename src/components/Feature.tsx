import type { ReactNode } from 'react'

type FeatureProps = {
  id?: string
  title: string
  body: string
  points: string[]
  /** Put the phones on the left on wide screens. */
  phonesFirst?: boolean
  /** Gives the section a slightly different background, so the page has rhythm. */
  tinted?: boolean
  children: ReactNode
}

export default function Feature({ id, title, body, points, phonesFirst, tinted, children }: FeatureProps) {
  return (
    <section id={id} className={`scroll-mt-16 ${tinted ? 'bg-surface' : ''}`}>
      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:gap-12 md:py-24 ${
          phonesFirst ? 'md:grid-cols-[6fr_5fr]' : 'md:grid-cols-[5fr_6fr]'
        }`}
      >
        <div className={phonesFirst ? 'md:order-2' : ''}>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{body}</p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={phonesFirst ? 'md:order-1' : ''}>{children}</div>
      </div>
    </section>
  )
}
