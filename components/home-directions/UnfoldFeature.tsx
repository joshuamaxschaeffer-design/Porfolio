import Link from 'next/link'
import { Reveal } from '@/components/animation/Reveal'
import { ScrollVar } from './ScrollVar'
import { CountUp } from './CountUp'
import { LoopVideo } from './LoopVideo'
import { unfold } from './content'

/**
 * Unfold as the home flagship. Warm charcoal field (the app's own palette),
 * the onboarding dunes loop behind it, and a fan of store screens that opens
 * as you scroll through the section. Stats count up on entry.
 */
export function UnfoldFeature({ index = '01' }: { index?: string }) {
  const fan = unfold.screens.slice(0, 3)
  return (
    <ScrollVar
      as="section"
      className="relative isolate w-screen left-1/2 right-1/2 -mx-[50vw] overflow-hidden bg-[#1c1a17] text-[#f5f2ed]"
    >
      <LoopVideo
        mp4={unfold.bgVideo}
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-[0.28]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(90% 70% at 75% 40%, rgba(28,26,23,0.2) 0%, rgba(28,26,23,0.85) 70%, #1c1a17 100%)',
        }}
      />

      <Link
        href={unfold.href}
        aria-label="Unfold. Read the case study"
        className="group block"
      >
        <div className="home-container grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          <div className="relative z-10 max-w-[34rem]">
            <Reveal>
              <p className="br-data text-[12px] uppercase tracking-[0.18em] text-[#a8a29e]">
                {index} · {unfold.kicker}
              </p>
              <div className="mt-6 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={unfold.mark}
                  alt=""
                  width={64}
                  height={64}
                  className="h-14 w-14 rounded-[14px] shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-rotate-6 md:h-16 md:w-16 md:rounded-[16px]"
                />
                <h2
                  className="text-[44px] font-medium leading-none tracking-tight md:text-[64px]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {unfold.title}
                </h2>
              </div>
              <p className="mt-6 text-lg leading-snug text-[#d9d3ca] md:text-[22px]">{unfold.lead}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {unfold.scope.map((s) => (
                  <li
                    key={s}
                    className="br-data rounded-[4px] border border-[#2f8f66] px-2.5 py-1 text-[12px] uppercase text-[#7ed3ae]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {unfold.stats.map((s) => (
                <div key={s.label}>
                  <dd
                    className="text-[26px] font-medium leading-none tracking-tight text-[#7ed3ae] md:text-[34px]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-2 text-[13px] leading-snug text-[#a8a29e]">{s.label}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f2ed] px-5 py-2.5 text-sm font-semibold text-[#1c1a17] transition-colors group-hover:bg-[#7ed3ae]">
                Case Study
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </span>
              <span className="text-[12px] text-[#8a847e]">{unfold.credit}</span>
            </div>
          </div>

          {/* The fan. Each card's spread and lift is a function of --p. */}
          <div className="relative h-[420px] [--fan0:56px] [--fan:24px] md:h-[600px] md:[--fan0:40px] md:[--fan:90px]" aria-hidden>
            {fan.map((s, i) => {
              const side = i - 1 // -1, 0, 1
              return (
                <div
                  key={s.src}
                  className="absolute left-1/2 top-1/2 w-[170px] md:w-[250px]"
                  style={{
                    zIndex: side === 0 ? 3 : 2,
                    transform: `translate(-50%, -50%) translateX(calc(${side} * (var(--fan0) + var(--fan) * clamp(0, (var(--p) - 0.15) * 2.5, 1)))) translateY(calc(${side === 0 ? -1 : 1} * (60px - 60px * clamp(0, (var(--p) - 0.15) * 2.5, 1)) + ${side === 0 ? -16 : 18}px)) rotate(calc(${side} * 9deg * clamp(0, (var(--p) - 0.15) * 2.5, 1)))`,
                    transition: 'transform 0.2s linear',
                  }}
                >
                  <div className="overflow-hidden rounded-[22px] shadow-[0_30px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt={s.alt} loading="lazy" className="block h-auto w-full" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Link>
    </ScrollVar>
  )
}
