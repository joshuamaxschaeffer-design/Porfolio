'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { HeroTimeline } from '@/components/blocks/home/HeroTimeline'
import { positioning } from './content'

/**
 * Direction A hero. The live wordmark and process timeline stay (they are the
 * brand), but the letters rise in on load, the label says what Joshua does,
 * and one plain line plus a live "Now" link tells a reviewer the story inside
 * the first scan. Keeps the nav-name hand-off from HomeHero.
 */
export function HeroA() {
  const sentinel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-home-hero', '')
    const el = sentinel.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.removeAttribute('data-home-name-shown')
        else root.setAttribute('data-home-name-shown', '')
      },
      { rootMargin: '-52px 0px 0px 0px', threshold: 0 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      root.removeAttribute('data-home-hero')
      root.removeAttribute('data-home-name-shown')
    }
  }, [])

  const letters = positioning.name.split('')

  return (
    <section className="relative pt-10 pb-10 md:pt-24 md:pb-14">
      <div className="home-container">
        <div className="w-fit">
          <h1
            aria-label={positioning.name}
            className="flex uppercase leading-[0.9] tracking-[-0.01em] text-[var(--br-ink,#070e2c)]"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: 'clamp(3rem, 11vw, 8.5rem)' }}
          >
            {letters.map((ch, i) => (
              <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.06em]">
                <span
                  className="hd-rise inline-block"
                  style={{ animationDelay: `${80 + i * 55}ms` }}
                >
                  {ch}
                </span>
              </span>
            ))}
          </h1>
          <div ref={sentinel} aria-hidden className="h-px w-px" />
          <div className="mt-4 flex items-center gap-4">
            <p
              className="shrink-0 whitespace-nowrap uppercase text-[var(--br-ink,#070e2c)]"
              style={{ fontFamily: 'var(--font-data)', fontSize: '14px', letterSpacing: '0.02em' }}
            >
              Product + Brand Design
            </p>
            <HeroTimeline className="min-w-0 flex-1" />
          </div>
        </div>

        <div className="hd-fade mt-10 flex max-w-[52rem] flex-col gap-5 md:mt-14" style={{ animationDelay: '700ms' }}>
          <p
            className="text-[22px] leading-[1.25] text-[var(--br-ink,#070e2c)] md:text-[32px]"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 400 }}
          >
            {positioning.lineA}
          </p>
          <Link
            href="/work/unfold"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#dcdce1] bg-white py-2 pl-3 pr-4 text-[14px] text-[#242627] shadow-[0_4px_14px_rgba(7,14,44,0.06)] transition-colors hover:border-[#070e2c]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2f8f66] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2f8f66]" />
            </span>
            {positioning.now}
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
