'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * Writes the element's scroll progress into a CSS variable (`--p`, 0 to 1) so
 * children can drive transforms with calc() and no React re-renders.
 *   0   = element top touches the bottom of the viewport
 *   0.5 = element centred in the viewport
 *   1   = element bottom leaves the top of the viewport
 * Reads native scroll position, so it stays correct under Lenis smooth scroll.
 * Under prefers-reduced-motion --p is pinned to 0.5 (the resting layout).
 */
export function ScrollVar({
  children,
  className,
  style,
  as: Tag = 'div',
  id,
}: {
  id?: string
  children: ReactNode
  className?: string
  style?: CSSProperties
  as?: 'div' | 'section'
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '0.5')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh - r.top) / (vh + r.height)
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={className}
      style={{ '--p': 0.5, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
