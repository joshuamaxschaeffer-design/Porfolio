'use client'

import { useEffect, useRef, useState } from 'react'

/** Counts from 0 to `value` once, when it scrolls into view. Static under reduced motion. */
export function CountUp({
  value,
  suffix = '',
  duration = 1400,
  className,
}: {
  value: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(0)
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / duration)
          const eased = 1 - Math.pow(1 - k, 3)
          setN(Math.round(value * eased))
          if (k < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    // Safety: never leave a number stuck at 0 (background tabs, etc).
    const safety = window.setTimeout(() => setN(value), duration + 4000)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      clearTimeout(safety)
    }
  }, [value, duration])

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {n.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}
