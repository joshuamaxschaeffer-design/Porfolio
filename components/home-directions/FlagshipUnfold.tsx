'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ScrollVar } from './ScrollVar'
import { LoopVideo } from './LoopVideo'
import { unfold } from './content'
import { Phone, ReaderScreen, WordStudyScreen } from './UnfoldPhones'
import { ufFontVars } from './unfoldFonts'
import { scriptureCredit } from './unfoldAppContent'

const PILLS = ['Strategy', 'UX', 'UI', 'Built with Claude', 'Launch']

/**
 * Home flagship for Unfold, built to sit beside the Baserate and Panda
 * flagships: full-bleed field, a label card in the same 480x375 format with
 * the same press-in hover, and a device scene that moves. Here the scene is a
 * fan of three store screens that opens as the band scrolls through the
 * viewport, and spreads further while the card is hovered (the same "hover the
 * card, the devices react" idea as Baserate and Panda). The whole band links
 * to the case study at /work/unfold; only the card shows the pointer.
 */
export function FlagshipUnfold() {
  const [cardHover, setCardHover] = useState(false)
  const open = 'clamp(0, (var(--p) - 0.12) * 2.6, 1)'

  return (
    <ScrollVar
      as="section"
      id="unfold"
      className={`relative isolate scroll-mt-14 w-screen left-1/2 right-1/2 -mx-[50vw] overflow-hidden bg-[#1c1a17] text-[#f5f2ed] ${ufFontVars}`}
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

      <Link href={unfold.href} aria-label="Unfold, designed and directed by Joshua, built with Claude. Read the case study" className="block cursor-default">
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
                  Designed + Directed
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
                    Live now
                  </span>
                </div>
              </div>
            </div>

            {/* DEVICE SCENE: two live app screens (reader + Neil's note, word
                study), parallax on scroll, spread apart while the card is hovered */}
            <div
              aria-hidden
              className="relative order-1 flex h-[470px] items-center justify-center [--s:0.44] md:h-[680px] md:[--s:0.72] lg:order-2"
              style={{ '--hov': cardHover ? 1 : 0 } as React.CSSProperties}
            >
              <div
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `translate(calc(-50% + 58% + 36px * var(--hov)), calc(-50% - 24px - 60px * ${open})) rotate(calc(3deg + 3deg * var(--hov)))`,
                  transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  zIndex: 1,
                }}
              >
                <Phone><WordStudyScreen /></Phone>
              </div>
              <div
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `translate(calc(-50% - 50% - 30px * var(--hov)), calc(-50% + 40px - 36px * ${open})) rotate(calc(-2deg - 2deg * var(--hov)))`,
                  transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  zIndex: 2,
                }}
              >
                <Phone><ReaderScreen /></Phone>
              </div>
            </div>
          </div>
          <p className="mt-8 text-center text-[12px] text-[#8a847e] lg:text-left">{unfold.credit}</p>
          <p className="mt-1 text-center text-[11px] text-[#6b655f] lg:text-left">{scriptureCredit}</p>
        </div>
      </Link>
    </ScrollVar>
  )
}
