import Link from 'next/link'
import { Marquee } from '@/components/animation/Marquee'
import { FlagshipBaserate } from '@/components/blocks/home/FlagshipBaserate'
import { FlagshipPanda } from '@/components/blocks/home/FlagshipPanda'
import { SecondaryRow } from '@/components/blocks/home/SecondaryRow'
import { HomeAboutCta } from '@/components/blocks/home/HomeAboutCta'
import { WeightType } from './WeightType'
import { FlagshipUnfold } from './FlagshipUnfold'
import { pick, positioning } from './content'

/**
 * Joshua's pick (Dec 21, 2026): option B's look for the top of the page, his
 * tagline as the headline, then today's home sections kept as they are, with
 * Unfold added as the second section:
 *   hero (B) · Unfold · Baserate · Panda Express · Wingstop/Samsung/Capabilities · values + CTA
 */
export function HomePick() {
  return (
    <>
      <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-[#f7f6f3]">
        <section className="pt-12 pb-12 md:pt-24 md:pb-20">
          <div className="home-container grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end">
            <WeightType
              lines={pick.headline}
              className="text-[36px] leading-[1] tracking-[-0.02em] text-[#070e2c] md:text-[84px]"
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
                See Unfold
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </section>
        <div className="border-t border-[#dcdce1] py-4">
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
      </div>

      <FlagshipUnfold />
      <FlagshipBaserate />
      <FlagshipPanda />
      <SecondaryRow />
      <HomeAboutCta />
    </>
  )
}
