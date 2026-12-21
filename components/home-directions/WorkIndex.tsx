'use client'

import Link from 'next/link'
import { motion, useMotionValue, useReducedMotion, useSpring, useVelocity, useTransform } from 'motion/react'
import { useState } from 'react'
import { work } from './content'

/**
 * Direction B's work list. A numbered editorial index: each row fills with
 * the project's color on hover while a preview card follows the cursor, tilting
 * with its velocity. Touch screens get an inline thumbnail per row instead.
 */
export function WorkIndex() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 })
  const vx = useVelocity(sx)
  const rotate = useTransform(vx, [-1600, 0, 1600], [-10, 0, 10], { clamp: true })

  const onMove = (e: React.PointerEvent) => {
    x.set(e.clientX)
    y.set(e.clientY)
  }

  return (
    <section className="relative" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      <div className="home-container">
        <div className="flex items-end justify-between border-b border-[#070e2c] pb-4">
          <p className="br-data text-[12px] uppercase tracking-[0.18em] text-[#585b6b]">Selected work</p>
          <p className="br-data text-[12px] uppercase tracking-[0.18em] text-[#585b6b]">{String(work.length).padStart(2, '0')} projects</p>
        </div>
        <ul>
          {work.map((w, i) => (
            <li key={w.href} className="border-b border-[#dcdce1]">
              <Link
                href={w.href}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group relative isolate grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-3 overflow-hidden py-6 md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_9rem] md:py-9"
              >
                {/* hover fill rises from the bottom in the project's color */}
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                  style={{ background: w.accent }}
                />
                <span
                  className="br-data pl-1 text-[13px] text-[#7e7f88] transition-colors duration-300 group-hover:text-[var(--on)] md:pl-3"
                  style={{ '--on': w.onAccent } as React.CSSProperties}
                >
                  {w.n}
                </span>
                <span
                  className="text-[34px] leading-none tracking-tight text-[#070e2c] transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-[var(--on)] md:text-[64px]"
                  style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, '--on': w.onAccent } as React.CSSProperties}
                >
                  {w.title}
                </span>
                <span
                  className="col-start-2 max-w-[30rem] text-[15px] leading-snug text-[#585b6b] transition-colors duration-300 group-hover:text-[var(--on)] md:col-start-auto md:text-[16px]"
                  style={{ '--on': w.onAccent } as React.CSSProperties}
                >
                  {w.line}
                </span>
                <span
                  className="br-data col-start-2 text-[12px] uppercase tracking-[0.12em] text-[#7e7f88] transition-colors duration-300 group-hover:text-[var(--on)] md:col-start-auto md:pr-3 md:text-right"
                  style={{ '--on': w.onAccent } as React.CSSProperties}
                >
                  {w.years}
                </span>
                {/* touch / small screens: inline thumbnail */}
                <span className="col-span-2 block overflow-hidden rounded-[10px] md:hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.image} alt="" loading="lazy" className="h-44 w-full object-cover" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Cursor-follow preview (desktop pointers only). */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
          style={{ x: sx, y: sy, rotate }}
        >
          <div className="-translate-x-1/2 -translate-y-1/2">
            {work.map((w, i) => (
              <div
                key={w.href}
                className="absolute left-0 top-0 h-[300px] w-[240px] overflow-hidden rounded-[14px] shadow-[0_30px_70px_rgba(7,14,44,0.35)] transition-[opacity,transform] duration-300 ease-out"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: `translate(-50%, -50%) scale(${active === i ? 1 : 0.85})`,
                  background: w.accent,
                }}
              >
                {w.video && active === i ? (
                  <video src={w.video} autoPlay muted loop playsInline className="h-full w-full object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={w.image} alt="" className="h-full w-full object-cover" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  )
}
