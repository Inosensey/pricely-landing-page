import Image from 'next/image'

type PhoneProps = {
  src: string
  alt: string
  /** Load right away (for the picture at the top of the page). */
  priority?: boolean
  className?: string
}

/** A screenshot inside a simple phone frame. The image is 720 x 1403. */
export default function Phone({ src, alt, priority, className = '' }: PhoneProps) {
  return (
    <div
      className={`overflow-hidden rounded-[1.6rem] border-[5px] border-[#26352f] bg-black shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] sm:rounded-[2.1rem] sm:border-[7px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={720}
        height={1403}
        priority={priority}
        sizes="(min-width: 640px) 300px, 45vw"
        className="block h-auto w-full"
      />
    </div>
  )
}
