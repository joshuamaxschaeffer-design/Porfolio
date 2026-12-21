import Link from 'next/link'
import { Marquee } from '@/components/animation/Marquee'
import { HeroC } from './HeroC'
import { GlowCard } from './GlowCard'
import { Crossfade } from './Crossfade'
import { CountUp } from './CountUp'
import { LoopVideo } from './LoopVideo'
import { cta, positioning, reel, stats, unfold, work } from './content'

const [, baserate, panda, wingstop, capabilities] = work

function TileLabel({ n, title, meta, dark = true }: { n: string; title: string; meta: string; dark?: boolean }) {
  return (
    <div className="relative z-10 flex items-end justify-between gap-4 p-5 md:p-6">
      <div>
        <p className={`br-data text-[11px] uppercase tracking-[0.16em] ${dark ? 'text-white/55' : 'text-[#070e2c]/55'}`}>{n} · {meta}</p>
        <p className={`mt-1 text-[24px] leading-none tracking-tight md:text-[30px] ${dark ? 'text-white' : 'text-[#070e2c]'}`} style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
          {title}
        </p>
      </div>
      <span aria-hidden className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:-rotate-45 ${dark ? 'bg-white text-[#05070f]' : 'bg-[#070e2c] text-white'}`}>→</span>
    </div>
  )
}

/**
 * Direction C, "Canvas". Dark, product-forward bento. Every tile is alive on
 * its own terms: Unfold screens crossfade, the reel and Wingstop footage loop,
 * stats count up, and a light follows the cursor across each tile. Boldest of
 * the three and the furthest from today's site.
 */
export function DirectionC() {
  return (
    <div className="bg-[#05070f] text-white">
      <HeroC />

      <section id="work" className="scroll-mt-20 pb-20 md:pb-28">
        <div className="home-container grid auto-rows-[220px] grid-cols-1 gap-4 md:auto-rows-[260px] md:grid-cols-4">
          {/* Unfold: the big tile */}
          <GlowCard href={unfold.href} label="Unfold. Read the case study" className="bg-[#1c1a17] md:col-span-2 md:row-span-2" style={{ minHeight: 460 }}>
            <LoopVideo mp4={unfold.bgVideo} className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1c1a17] via-[#1c1a17]/40 to-transparent" />
            <div className="absolute right-6 top-6 bottom-24 w-[42%] max-w-[230px] md:right-10">
              <Crossfade images={unfold.screens} className="h-full w-full" imgClassName="rounded-[18px] object-cover object-top shadow-[0_24px_60px_rgba(0,0,0,0.6)]" />
            </div>
            <div className="absolute left-5 top-5 max-w-[48%] md:left-6 md:top-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={unfold.mark} alt="" className="h-12 w-12 rounded-[12px]" />
              <p className="mt-5 text-[40px] leading-none tracking-tight text-[#7ed3ae] md:text-[52px]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
                <CountUp value={14024} />
              </p>
              <p className="mt-2 text-[14px] text-[#d9d3ca]">original word studies, written by a system I designed</p>
            </div>
            <div className="absolute inset-x-0 bottom-0">
              <TileLabel n="01" title="Unfold" meta="Designed, built, shipped · 2026" />
            </div>
          </GlowCard>

          {/* Reel */}
          <div className="relative overflow-hidden rounded-[22px] ring-1 ring-white/10 md:col-span-2">
            <LoopVideo mp4={reel.mp4} webm={reel.webm} poster={reel.poster} label={reel.label} controls className="absolute inset-0 h-full w-full object-cover" />
            <p className="br-data pointer-events-none absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/85 backdrop-blur">Reel</p>
          </div>

          {/* Baserate */}
          <GlowCard href={baserate.href} label="Baserate. Read the case study" className="bg-[#0A2A66]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/baserate/system/baserate-desktop-ui.webp" alt="" loading="lazy" className="absolute -right-10 top-4 w-[120%] max-w-none rounded-[10px] opacity-90 shadow-2xl transition-transform duration-700 group-hover:-translate-x-6" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0A2A66] via-[#0A2A66]/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0"><TileLabel n="02" title="Baserate" meta="Fintech OS" /></div>
          </GlowCard>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-[22px] bg-white/[0.04] p-5 ring-1 ring-white/10 md:p-6">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-[28px] leading-none tracking-tight md:text-[32px]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
                  <CountUp value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1.5 text-[12px] leading-snug text-white/55">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Panda */}
          <GlowCard href={panda.href} label="Panda Express. Read the case study" className="bg-[#D02B2E] md:row-span-2" style={{ minHeight: 300 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={panda.image} alt="" loading="lazy" className="absolute left-1/2 top-6 w-[62%] -translate-x-1/2 rotate-[-4deg] rounded-[14px] shadow-2xl transition-transform duration-700 group-hover:rotate-0 group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#D02B2E] from-25% via-[#D02B2E]/60 via-45% to-transparent" />
            <div className="absolute inset-x-0 bottom-0"><TileLabel n="03" title="Panda Express" meta="4.8 stars · 16M+ members" /></div>
          </GlowCard>

          {/* Wingstop */}
          <GlowCard href={wingstop.href} label="Wingstop. Read the case study" className="bg-[#0a6b3e] md:col-span-2 md:row-span-2" style={{ minHeight: 300 }}>
            <LoopVideo mp4={wingstop.video!} className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0"><TileLabel n="04" title="Wingstop" meta="App + Digital" /></div>
          </GlowCard>

          {/* Capabilities */}
          <GlowCard href={capabilities.href} label="Capabilities. See the full range" className="bg-[#eceae6] md:row-span-2" style={{ minHeight: 300 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={capabilities.image} alt="" loading="lazy" className="absolute inset-x-0 top-20 mx-auto w-[88%] rounded-[12px] transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-x-0 top-6 text-[#070e2c]">
              <Marquee duration={18} gap="gap-6">
                {positioning.disciplines.map((d) => (
                  <span key={d} className="whitespace-nowrap rounded-full border border-[#070e2c]/20 px-4 py-2 text-[15px]">{d}</span>
                ))}
              </Marquee>
            </div>
            <div className="absolute inset-x-0 bottom-0"><TileLabel n="05" title="Capabilities" meta="Samsung, Mindbody, more" dark={false} /></div>
          </GlowCard>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 md:py-28">
        <div className="home-container flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[40rem] text-[34px] leading-tight md:text-[52px]" style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>
            {cta.heading}
          </h2>
          <div className="md:text-right">
            <p className="text-white/60">{cta.body}</p>
            <Link href={cta.href} className="group mt-4 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#05070f] hover:bg-[#7ed3ae]">
              {cta.label} <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
