import type { Metadata } from 'next'
import Link from 'next/link'
import { BRANDS } from '@/lib/brand'
import { OPTIONS } from '@/components/home-directions/OptionSwitcher'

/**
 * Review index for the three home page directions (Dec 2026). Not linked from
 * the site and noindexed. Remove this folder once a direction ships.
 */
export const metadata: Metadata = { title: 'Home options', robots: { index: false, follow: false } }

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ brand }))
}

const THUMB: Record<string, string> = {
  a: '/home-directions/option-a.jpg',
  b: '/home-directions/option-b.jpg',
  c: '/home-directions/option-c.jpg',
  pick: '/home-directions/option-pick.jpg',
}

export default function HomeOptions() {
  return (
    <section className="py-16 md:py-24">
      <div className="home-container">
        <p className="br-data text-[12px] uppercase tracking-[0.18em] text-[#585b6b]">Preview · not public</p>
        <h1 className="mt-3 text-[40px] leading-tight text-[#070e2c] md:text-[56px]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
          Three home page directions
        </h1>
        <p className="mt-4 max-w-[40rem] text-[17px] text-[#585b6b]">
          All three lead with Unfold, share one muted reel, and keep the same work order: Unfold, Baserate, Panda Express, Wingstop, Capabilities. Open each and scroll. Hover the work.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {OPTIONS.map((o) => (
            <Link key={o.key} href={`/home-options/${o.key}`} className="group block">
              <div className="aspect-[4/5] overflow-hidden rounded-[16px] border border-[#dcdce1] bg-[#f8f8fb]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={THUMB[o.key]} alt={`Option ${o.key.toUpperCase()} preview`} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-4 text-[22px] text-[#070e2c]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
                {o.key === 'pick' ? '★' : o.key.toUpperCase()} · {o.name}
              </p>
              <p className="mt-1 text-[15px] text-[#585b6b]">{o.note}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
