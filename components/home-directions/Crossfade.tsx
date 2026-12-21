'use client'

import { useEffect, useState } from 'react'

/** Cycles through images with a crossfade. Holds the first image under reduced motion. */
export function Crossfade({
  images,
  interval = 2600,
  className = '',
  imgClassName = '',
}: {
  images: { src: string; alt: string }[]
  interval?: number
  className?: string
  imgClassName?: string
}) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % images.length), interval)
    return () => clearInterval(t)
  }, [images.length, interval])
  return (
    <div className={`relative ${className}`}>
      {images.map((im, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={im.src}
          src={im.src}
          alt={k === i ? im.alt : ''}
          loading={k < 2 ? 'eager' : 'lazy'}
          className={`absolute inset-0 h-full w-full transition-[opacity,transform] duration-700 ease-out ${imgClassName}`}
          style={{ opacity: k === i ? 1 : 0, transform: k === i ? 'scale(1)' : 'scale(1.04)' }}
        />
      ))}
    </div>
  )
}
