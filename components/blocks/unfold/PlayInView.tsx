'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Holds the CSS loops inside it at their first frame until the block scrolls
 * into view, then plays them; pauses them again once it leaves the screen.
 * Works by toggling a data attribute that globals.css reads
 * ([data-uf-play] rules). No layout or scroll handling of its own.
 */
export function PlayInView({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      el?.setAttribute('data-uf-play', 'on')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => el.setAttribute('data-uf-play', entry.isIntersecting ? 'on' : 'off'),
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} data-uf-play="off" className={className}>
      {children}
    </div>
  )
}
