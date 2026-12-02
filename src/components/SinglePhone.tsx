import Phone from './Phone'

export default function SinglePhone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative isolate flex justify-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 m-auto h-3/4 w-3/4 rounded-full bg-elevated blur-3xl"
      />
      <Phone src={src} alt={alt} priority={priority} className="w-[62%] max-w-[300px]" />
    </div>
  )
}
