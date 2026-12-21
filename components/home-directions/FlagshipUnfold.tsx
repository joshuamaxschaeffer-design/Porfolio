'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ScrollVar } from './ScrollVar'
import { LoopVideo } from './LoopVideo'
import { unfold } from './content'

const PILLS = ['Strategy', 'UX', 'UI', 'Build', 'Launch']

/**
 * Home flagship for Unfold, built to sit beside the Baserate and Panda
 * flagships: full-bleed field, a label card in the same 480x375 format with
 * the same press-in hover, and a device scene that moves. Here the scene is a
 * fan of three store screens that opens as the band scrolls through the
 * viewport, and spreads further while the card is hovered (the same "hover the
 * card, the devices react" idea as Baserate and Panda). The whole band links
 * to the case study; only the card shows the pointer.
 */
export function FlagshipUnfold() {
  const [cardHover, setCardHover] = useState(false)
  const fan = unfold.screens.slice(0, 3)
  const open = 'clamp(0, (var(--p) - 0.12) * 2.6, 1)'

  return (
    <ScrollVar
      as="section"
      className="relative isolate w-screen left-1/2 right-1/2 -mx-[50vw] overflow-hidden bg-[#1c1a17] text-[#f5f2ed]"
    >
      <LoopVideo
        mp4={unfold.bgVideo}
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-[0.3]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(80% 70% at 70% 45%, rgba(28,26,23,0.15) 0%, rgba(28,26,23,0.8) 70%, #1c1a17 100%)',
        }}
      />

      <Link href={unfold.href} aria-label="Unfold. Read the case study" className="block cursor-default">
        <div className="home-container pt-6 pb-16 md:py-24">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-16">
            {/* LABEL CARD, same format as the Baserate and Panda cards */}
            <div className="relative z-20 order-2 lg:order-1">
              <div
                onMouseEnter={() => setCardHover(true)}
                onMouseLeave={() => setCardHover(false)}
                className="mx-auto flex aspect-[480/375] w-full max-w-[480px] origin-center cursor-pointer flex-col justify-center gap-5 rounded-[8px] border border-white/20 bg-[#24211d]/95 px-8 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.4)] backdrop-blur transition-transform duration-[600ms] ease-out will-change-transform hover:scale-[0.965]"
              >
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={unfold.mark} alt="" width={56} height={56} className="h-14 w-14 rounded-[13px] shadow-[0_8px_24px_rgba(0,0,0,0.45)]" />
                  <span className="text-[34px] font-medium leading-none tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                    Unfold
                  </span>
                </div>
                <p
                  className="uppercase"
                  style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: 'clamp(20px, 2.2vw, 28px)' }}
                >
                  Designed + Built
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {PILLS.map((p) => (
                    <li
                      key={p}
                      className="rounded-[2px] border border-[#7ed3ae] px-2 py-1.5 text-[#7ed3ae]"
                      style={{ fontFamily: 'var(--font-body)', fontSize: '15px' }}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="group inline-flex items-center gap-2 rounded-full bg-[#f5f2ed] px-5 py-2.5 text-sm font-semibold text-[#1c1a17]">
                    Case Study
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                  <span className="flex items-center gap-2 text-[13px] text-[#d9d3ca]">
                    <span className="h-2 w-2 rounded-full bg-[#7ed3ae]" />
                    Live on the App Store
                  </span>
                </div>
              </div>
            </div>

            {/* DEVICE SCENE: three store screens fan open on scroll, wider on card hover */}
            <div
              aria-hidden
              className="relative order-1 h-[400px] [--fan0:52px] [--fan:26px] md:h-[620px] md:[--fan0:46px] md:[--fan:110px] lg:order-2"
              style={{ '--hov': cardHover ? 1 : 0 } as React.CSSProperties}
            >
              {fan.map((s, i) => {
                const side = i - 1
                return (
                  <div
                    key={s.src}
                    className="absolute left-1/2 top-1/2 w-[160px] md:w-[260px]"
                    style={{
                      zIndex: side === 0 ? 3 : 2,
                      transform: `translate(-50%, -50%) translateX(calc(${side} * (var(--fan0) + var(--fan) * ${open} + 36px * var(--hov)))) translateY(calc(${side === 0 ? -1 : 1} * (56px - 56px * ${open}) + ${side === 0 ? -18 : 20}px - 10px * var(--hov))) rotate(calc(${side} * (8deg * ${open} + 4deg * var(--hov))))`,
                      transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
                    }}
                  >
                    <div className="overflow-hidden rounded-[22px] shadow-[0_30px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt="" loading="lazy" className="block h-auto w-full" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <p className="mt-8 text-center text-[12px] text-[#8a847e] lg:text-left">{unfold.credit}</p>
        </div>
      </Link>
    </ScrollVar>
  )
}
