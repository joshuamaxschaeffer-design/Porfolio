'use client'

import Link from 'next/link'
import { positioning } from './content'

/**
 * Direction C hero. Dark canvas, a light that trails the cursor, and three
 * short beats that rise in. The blueprint grid drifts slowly behind.
 */
export function HeroC() {
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }
  return (
    <section
      onPointerMove={onMove}
      className="relative isolate overflow-hidden pt-16 pb-16 md:pt-28 md:pb-24"
      style={{ '--gx': '70%', '--gy': '30%' } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="hd-grid pointer-events-none absolute inset-0 -z-20 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(80% 70% at 50% 30%, black, transparent)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-[background] duration-300"
        style={{
          background:
            'radial-gradient(600px circle at var(--gx) var(--gy), rgba(126,211,174,0.16), transparent 60%), radial-gradient(900px circle at 85% 0%, rgba(10,42,102,0.55), transparent 60%)',
        }}
      />
      <div className="home-container">
        <p className="hd-fade br-data text-[12px] uppercase tracking-[0.2em] text-white/55">
          {positioning.fullName} · {positioning.role}
        </p>
        <h1
          aria-label={positioning.headlineC.join(' ')}
          className="mt-6 text-[56px] leading-[0.95] tracking-[-0.03em] text-white md:text-[128px]"
          style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}
        >
          {positioning.headlineC.map((w, i) => (
            <span key={w} aria-hidden className="block overflow-hidden pb-[0.06em]">
              <span
                className={`hd-rise block ${i === 2 ? 'bg-gradient-to-r from-[#7ed3ae] via-[#c8e6ff] to-white bg-clip-text text-transparent' : ''}`}
                style={{ animationDelay: `${150 + i * 140}ms` }}
              >
                {w}
              </span>
            </span>
          ))}
        </h1>
        <div className="hd-fade mt-8 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,34rem)_auto] md:items-end md:justify-between" style={{ animationDelay: '650ms' }}>
          <p className="text-[18px] leading-relaxed text-white/70 md:text-[20px]">{positioning.proof}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="#work" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#05070f] transition-colors hover:bg-[#7ed3ae]">
              See the work
            </Link>
            <Link href="/contact" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
