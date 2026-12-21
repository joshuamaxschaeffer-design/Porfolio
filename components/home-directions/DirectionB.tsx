import Link from 'next/link'
import { Marquee } from '@/components/animation/Marquee'
import { Reveal } from '@/components/animation/Reveal'
import { WeightType } from './WeightType'
import { WorkIndex } from './WorkIndex'
import { ReelBand } from './ReelBand'
import { cta, positioning, unfold } from './content'

/**
 * Direction B, "Index". Editorial and type-led. The headline reacts to the
 * cursor, the work is a numbered index with a cursor-follow preview, and
 * Unfold gets a scrolling strip of its store screens. Quietest of the three,
 * and the one that reads most like a design lead's site.
 */
export function DirectionB() {
  return (
    <div className="bg-[#f7f6f3]">
      <section className="pt-12 pb-14 md:pt-24 md:pb-20">
        <div className="home-container grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end">
          <WeightType
            lines={positioning.headlineB}
            className="text-[40px] leading-[0.98] tracking-[-0.02em] text-[#070e2c] md:text-[92px]"
          />
          <div className="hd-fade max-w-[26rem] lg:pb-3" style={{ animationDelay: '600ms' }}>
            <p className="br-data text-[12px] uppercase tracking-[0.18em] text-[#585b6b]">
              {positioning.fullName} · {positioning.role}
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-[#242627]">{positioning.proof}</p>
            <Link
              href="/work/unfold"
              className="group mt-6 inline-flex items-center gap-2 border-b border-[#070e2c] pb-1 text-[15px] font-medium text-[#070e2c]"
            >
              See Unfold first
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="border-y border-[#dcdce1] py-4">
        <Marquee duration={28} gap="gap-12">
          {positioning.disciplines.map((d, i) => (
            <span
              key={i}
              className="flex items-center gap-12 whitespace-nowrap text-[22px] text-[#070e2c] md:text-[28px]"
              style={{ fontFamily: 'var(--font-heading)', fontWeight: 300 }}
            >
              {d}
              <span aria-hidden className="text-[#ae7d00]">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="pt-14 md:pt-20">
        <WorkIndex />
      </div>

      {/* Unfold spotlight: store screens drifting past on warm paper. */}
      <section className="mt-20 overflow-hidden bg-[#1c1a17] py-14 text-[#f5f2ed] md:mt-28 md:py-20">
        <div className="home-container mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="br-data text-[12px] uppercase tracking-[0.18em] text-[#a8a29e]">01 · {unfold.kicker}</p>
            <h2 className="mt-3 max-w-[40rem] text-[28px] leading-tight md:text-[40px]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 400 }}>
              Unfold. {unfold.lead}
            </h2>
          </Reveal>
          <Link href={unfold.href} className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#f5f2ed] md:self-auto px-5 py-2.5 text-sm font-semibold text-[#1c1a17] hover:bg-[#7ed3ae]">
            Case Study <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <Marquee duration={45} gap="gap-6">
          {unfold.screens.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={s.src}
              alt={s.alt}
              loading="lazy"
              className="h-[360px] w-auto rounded-[18px] md:h-[460px]"
            />
          ))}
        </Marquee>
        <p className="home-container mt-8 text-[12px] text-[#8a847e]">{unfold.credit}</p>
      </section>

      <ReelBand />

      <section className="pb-24 pt-10 md:pb-32">
        <div className="home-container border-t border-[#070e2c] pt-10 md:flex md:items-end md:justify-between">
          <h2 className="max-w-[36rem] text-[32px] leading-tight text-[#070e2c] md:text-[48px]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 400 }}>
            {cta.heading}
          </h2>
          <div className="mt-6 md:mt-0 md:text-right">
            <p className="text-[16px] text-[#585b6b]">{cta.body}</p>
            <Link href={cta.href} className="group mt-4 inline-flex items-center gap-2 rounded-full bg-[#070e2c] px-6 py-3 text-sm font-semibold text-white">
              {cta.label} <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
