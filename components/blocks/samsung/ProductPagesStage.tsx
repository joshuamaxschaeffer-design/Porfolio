'use client'

import { useEffect, useRef, useState } from 'react'
import { webPages } from './data'
import { imgSize } from '@/lib/imageSize'

const W = '/samsung/work'

/**
 * ProductPagesStage — the signature Behance "Product Pages" moment (rebuilt per
 * Joshua's 2nd feedback, 2026-06-19):
 *  - gradient fills the WHOLE section, SHARP edges (blur clipped by overflow).
 *  - the full landing pages sit on the LEFT, copy on the RIGHT.
 *  - BIG — the pages overflow the top and bottom of the band (intentionally
 *    cropped) for a cinematic, immersive feel.
 *  - PRONOUNCED perspective: the row is rotated harder (~ +15° more than before)
 *    and each successive page recedes (scales down) to the left so the
 *    left-most reads farthest away.
 *  - alternating up/down parallax on scroll, in the tilt direction.
 *  - NO rounded corners anywhere.
 */
export function ProductPagesStage() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const reduce = useRef(false)

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        const center = r.top + r.height / 2
        const p = (vh / 2 - center) / (vh / 2 + r.height / 2)
        setProgress(Math.max(-1, Math.min(1, p)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const amp = reduce.current ? 0 : 64

  return (
    <div ref={ref} className="relative overflow-hidden bg-[#1c8aa6]">
      {/* blurred multi-color wash, clipped to the band (sharp top/bottom) */}
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{ inset: '-20%', filter: 'blur(80px)', WebkitFilter: 'blur(80px)' }}
      >
        <div
          className="absolute inset-0"
          style={{
            filter: 'blur(55px)',
            WebkitFilter: 'blur(55px)',
            backgroundColor: '#1c8aa6',
            backgroundImage: [
              'linear-gradient(105deg, #37c090 0%, #2b98a0 32%, #1f84a9 60%, #2766b0 100%)',
              'radial-gradient(60% 80% at 12% 26%, rgba(74,222,150,0.95) 0%, rgba(74,222,150,0) 60%)',
              'radial-gradient(55% 75% at 80% 18%, rgba(80,150,210,0.85) 0%, rgba(80,150,210,0) 58%)',
              'radial-gradient(70% 90% at 92% 84%, rgba(31,132,169,0.95) 0%, rgba(31,132,169,0) 62%)',
              'radial-gradient(50% 70% at 42% 96%, rgba(43,200,160,0.7) 0%, rgba(43,200,160,0) 60%)',
            ].join(','),
          }}
        />
      </div>

      {/* Two-column at lg+ (pages left, copy right). Below lg it stacks: copy
          on top, then the pages fan in its own bounded height so it never
          overlaps the copy. */}
      <div className="relative grid grid-cols-1 items-center gap-8 lg:min-h-[1020px] lg:grid-cols-[1.55fr_1fr]">
        {/* LEFT: the angled, receding page fan. At lg+ it fills the left
            background and bleeds off the left edge; sub-lg it's centered and
            fully on-screen. Bounded height at sub-lg so the absolutely-
            positioned fan has room and can't cover the copy. */}
        <div
          className="relative order-2 h-[clamp(330px,56vw,560px)] lg:order-1 lg:h-full"
          style={{ perspective: '2200px', perspectiveOrigin: '50% 50%' }}
        >
          {/* Pages rendered Note→Tab→Gear left-to-right so the GEAR page lands
              FARTHEST RIGHT and largest/nearest; the others recede to the left.
              Sub-lg (fix, 2026-06-25): the fan is centered and the pages are
              sized down (--pp-w) so all three read inside the band — it used to
              be right-anchored and shoved off-screen, showing only one page.
              lg+ restores the right-anchored desktop fan (right-[2%]). */}
          <div
            className="absolute left-1/2 right-auto top-1/2 flex items-center gap-[clamp(8px,3vw,28px)] [--pp-ry:-20deg] [--pp-rz:3deg] [--pp-tx:calc(-50%_-_2vw)] [--pp-w:clamp(96px,30vw,300px)] lg:left-auto lg:right-[2%] lg:gap-7 lg:[--pp-ry:-32deg] lg:[--pp-rz:8deg] lg:[--pp-tx:0px] lg:[--pp-w:clamp(300px,32vw,520px)]"
            style={{
              // Sub-lg the fan is CENTERED (not right-anchored) and scales with the
              // viewport so all three pages stay on-screen — ~2x the pages at tablet
              // width, shrinking to fit down to 320px phones (fix 2026-06-25).
              //  - --pp-w / gap grow with vw so size AND spread scale together.
              //  - --pp-tx centers the row: translateX(-50%) minus a 2vw nudge that
              //    grows with page size to offset the nearest (right-most) page's
              //    perspective bulge.
              //  - --pp-ry/--pp-rz soften the rotation (-20deg / 3deg) so the bigger
              //    fan still fits the band. lg+ restores the right-anchored desktop
              //    fan (right-[2%], -32deg / 8deg).
              transform:
                'translateY(-50%) translateX(var(--pp-tx, 0px)) rotateX(10deg) rotateY(var(--pp-ry, -32deg)) rotateZ(var(--pp-rz, 8deg))',
              transformStyle: 'preserve-3d',
            }}
          >
            {[...webPages.shots].reverse().map((s, i, arr) => {
              const dir = i % 2 === 0 ? 1 : -1
              // i=0 (leftmost, Note) = farthest/smallest; last (Gear) = nearest/largest
              const near = i // 0 = far/small ... n-1 = near/large
              const scale = 0.82 + near * 0.16
              return (
                <ParallaxPage
                  key={s.file}
                  file={s.file}
                  alt={s.alt}
                  offset={progress * amp * dir}
                  scale={scale}
                  z={(near - 1) * 150}
                />
              )
            })}
          </div>
        </div>

        {/* RIGHT: copy. On mobile the angled pages fill the background and can
            climb over this text, so the copy sits on an OPAQUE card that matches
            the section's background (teal) — it can't be seen through, so the
            text always reads on top of the mockups (#2, 2026-06-20). At lg+ the
            two-column layout keeps them apart, so the card backing is dropped. */}
        <div className="relative z-20 order-1 lg:order-2 lg:pt-0">
          <div className="mx-6 mt-6 border border-white/70 bg-[#1c8aa6] bg-[linear-gradient(105deg,rgba(55,192,144,0.55)_0%,rgba(43,152,160,0.35)_55%,rgba(39,102,176,0.45)_100%)] px-5 py-6 sm:mx-10 lg:mx-0 lg:mt-0 lg:border-0 lg:bg-transparent lg:bg-none lg:p-0 lg:pr-[8%]">
            <p className="br-data text-[12px] font-semibold uppercase tracking-[0.2em] text-white/90">
              {webPages.tag}
            </p>
            <h3 className="mt-3 text-[26px] font-semibold leading-tight text-white sm:text-[30px] md:text-[40px]">
              {webPages.title}
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-normal text-white/85 md:text-base">
              {webPages.body}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/** One full landing page, tilted, receding, drifting on scroll. Sharp corners. */
function ParallaxPage({
  file,
  alt,
  offset,
  scale,
  z,
}: {
  file: string
  alt: string
  offset: number
  scale: number
  z: number
}) {
  return (
    <figure
      className="relative shrink-0 overflow-hidden ring-1 ring-white/20"
      style={{
        // Width is driven by the --pp-w CSS var set on the fan wrapper so it can
        // be halved on narrow viewports and restored at lg+ (Joshua, 2026-06-24).
        width: 'var(--pp-w, clamp(300px, 32vw, 520px))',
        transform: `translateY(${offset}px) translateZ(${z}px) scale(${scale})`,
        transformOrigin: 'center center',
        boxShadow: '0 50px 90px -28px rgba(0,0,0,0.6), 0 12px 28px -10px rgba(0,0,0,0.5)',
        willChange: 'transform',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${W}/${file}`} {...imgSize(`${W}/${file}`)} alt={alt} loading="lazy" draggable={false} className="block w-full" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(120deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 32%)' }}
      />
    </figure>
  )
}
