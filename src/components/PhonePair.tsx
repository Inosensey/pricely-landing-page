import Phone from './Phone'

type Shot = { src: string; alt: string }

/** Two phones side by side. The second one sits a little lower, so it reads as "the next step". */
export default function PhonePair({ first, second }: { first: Shot; second: Shot }) {
  return (
    <div className="relative isolate flex items-start justify-center gap-3 sm:gap-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 m-auto h-3/4 w-3/4 rounded-full bg-elevated blur-3xl"
      />
      <Phone src={first.src} alt={first.alt} className="w-[46%] max-w-[300px]" />
      <Phone src={second.src} alt={second.alt} className="mt-10 w-[46%] max-w-[300px] sm:mt-14" />
    </div>
  )
}
