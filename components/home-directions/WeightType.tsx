'use client'

import { useEffect, useRef } from 'react'

/**
 * Headline whose letters get heavier near the cursor (Lexend Deca is a
 * variable font, 100 to 900). Lines rise in on load. Under reduced motion the
 * text sits at its base weight and nothing tracks the pointer.
 */
export function WeightType({
  lines,
  className,
  base = 300,
  peak = 800,
  radius = 220,
}: {
  lines: string[]
  className?: string
  base?: number
  peak?: number
  radius?: number
}) {
  const root = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const chars = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-ch]'))
    let mx = -9999
    let my = -9999
    let raf = 0
    const paint = () => {
      raf = 0
      for (const c of chars) {
        const r = c.getBoundingClientRect()
        const d = Math.hypot(r.left + r.width / 2 - mx, r.top + r.height / 2 - my)
        const t = Math.max(0, 1 - d / radius)
        const w = base + (peak - base) * t * t
        c.style.fontVariationSettings = `'wght' ${w.toFixed(0)}`
      }
    }
    const onMove = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onLeave = () => {
      mx = my = -9999
      if (!raf) raf = requestAnimationFrame(paint)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [base, peak, radius])

  return (
    <h1 ref={root} aria-label={lines.join(' ')} className={className}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden className="-mb-[0.14em] block overflow-hidden pb-[0.22em]">
          <span className="hd-rise block" style={{ animationDelay: `${120 + li * 120}ms` }}>
            {line.split(' ').map((word, wi, words) => (
              <span key={wi} className="inline-block whitespace-nowrap">
                {word.split('').map((ch, ci) => (
                  <span
                    key={ci}
                    data-ch
                    className="inline-block transition-[font-variation-settings] duration-200 ease-out"
                    style={{ fontVariationSettings: `'wght' ${base}` }}
                  >
                    {ch}
                  </span>
                ))}
                {wi < words.length - 1 ? '\u00a0' : ''}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  )
}
