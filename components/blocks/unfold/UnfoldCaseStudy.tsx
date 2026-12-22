import type { CSSProperties, ReactNode } from 'react'
import { SectionNav, type SectionNavItem } from '../baserate/SectionNav'
import { StatCounters } from '../shared/StatCounters'
import { Reveal } from '@/components/animation/Reveal'
import { LoopVideo } from '@/components/home-directions/LoopVideo'
import { Phone, ReaderScreen, WordStudyScreen } from '@/components/home-directions/UnfoldPhones'
import { ufFontVars } from '@/components/home-directions/unfoldFonts'
import { scriptureCredit } from '@/components/home-directions/unfoldAppContent'
import { BOOKS } from './books'
import { STORE_URL, books, deepDive, notes, outcomes, overview, readers, reading, shipped } from './data'
import { NoteWritingScreen, PullToGuideScreen } from './AppDemos'
import { PlayInView } from './PlayInView'

/**
 * Unfold case study. Same editorial system as Panda and Baserate (br-*
 * container, type and cards, the numbered section rail, More Work footer),
 * in Unfold's own palette. Every visual is the real app: screens rebuilt in
 * HTML from its design system and filled with its shipped content (NASB,
 * Neil's notes, Deep Dive, book guides, header photos), animated in CSS and
 * still under prefers-reduced-motion. No App Store screenshots.
 */

const GREEN = '#349c72'
const ORANGE = '#db4a2b'
const CHAR = '#1c1a17'
const CREAM = '#fff6e8'

const NAV_ITEMS: SectionNavItem[] = [
  { id: 'overview', title: 'Overview' },
  { id: 'readers', title: 'Who It’s For' },
  { id: 'reader', title: 'The Reader' },
  { id: 'notes', title: 'Your Notes' },
  { id: 'deep-dive', title: 'Deep Dive' },
  { id: 'books', title: 'Book Guides' },
  { id: 'shipped', title: 'How It Shipped' },
  { id: 'outcomes', title: 'Outcomes' },
]

const heading: CSSProperties = { fontFamily: 'var(--br-font-heading)' }

function Eyebrow({ children, color = ORANGE }: { children: ReactNode; color?: string }) {
  return (
    <p className="br-data text-[13px] uppercase tracking-[0.14em] md:text-[15px]" style={{ color }}>
      {children}
    </p>
  )
}

function SectionHead({ eyebrow, title, intro, dark = false }: { eyebrow?: string; title: string; intro: string; dark?: boolean }) {
  return (
    <Reveal>
      {eyebrow && <Eyebrow color={dark ? '#ef6c4a' : ORANGE}>{eyebrow}</Eyebrow>}
      <h2
        className={`${eyebrow ? 'mt-3 ' : ''}text-[32px] font-medium uppercase leading-none md:text-[40px]`}
        style={{ ...heading, color: dark ? '#f5f2ed' : 'var(--br-ink)' }}
      >
        {title}
      </h2>
      <p className="mt-3 max-w-3xl text-lg md:text-[22px]" style={{ color: dark ? 'rgba(245,242,237,0.75)' : 'var(--br-muted)' }}>
        {intro}
      </p>
    </Reveal>
  )
}

/* ── 1. Overview ─────────────────────────────────────────────────────────── */

function OverviewSection() {
  return (
    <section id="overview" className="relative isolate overflow-hidden text-white" style={{ background: CHAR }}>
      <LoopVideo mp4="/unfold/onboarding/dunes.mp4" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-[0.32]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'radial-gradient(90% 80% at 75% 50%, rgba(28,26,23,0.1) 0%, rgba(28,26,23,0.75) 65%, #1c1a17 100%)' }} />
      <div className="br-container relative py-16 md:py-24">
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)] lg:gap-8">
          <div className="relative z-10 p-0 sm:rounded-[var(--br-card-radius)] sm:border sm:border-white/60 sm:bg-[#24211d]/90 sm:p-10 sm:backdrop-blur md:p-[60px]">
            <div className="flex items-center gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/unfold/brand/unfold-mark-400.webp" alt="" width={200} height={200} className="h-[88px] w-[88px] rounded-[22px] shadow-[0_12px_30px_rgba(0,0,0,0.45)] md:h-[120px] md:w-[120px] md:rounded-[28px]" />
              <h1 className="text-[48px] font-medium leading-none tracking-tight md:text-[72px]" style={{ ...heading, color: '#f5f2ed' }}>Unfold</h1>
            </div>
            <p className="br-data mt-6 flex items-center gap-2 text-base text-white md:text-[22px]">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
              {overview.dateRange}
            </p>
            <div className="mt-10">
              <h2 className="text-[32px] font-medium uppercase leading-none md:text-[40px]" style={{ ...heading, color: '#f5f2ed' }}>Overview</h2>
              <p className="mt-3 max-w-2xl text-lg leading-snug text-white/90 md:text-[22px]">{overview.lead}</p>
            </div>
            <div className="mt-9">
              <p className="text-lg font-medium uppercase leading-none md:text-[22px]" style={heading}>Role</p>
              <p className="mt-2 text-lg text-white/90 md:text-[22px]">{overview.role}</p>
            </div>
            <div className="mt-9">
              <p className="text-lg font-medium uppercase leading-none md:text-[22px]" style={heading}>Scope</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {overview.scope.map((s) => (
                  <li key={s} className="br-data rounded-[var(--br-tag-radius)] border px-4 py-2.5 text-[15px] leading-none md:text-[20px]" style={{ borderColor: '#7ed3ae', color: '#7ed3ae' }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-9 text-lg text-white md:text-[22px]">{overview.credit}</p>
            <p className="mt-4 flex items-center gap-2 text-[15px] text-white/80 md:text-[17px]"><span className="h-2 w-2 rounded-full bg-[#7ed3ae]" />Live now</p>
          </div>

          {/* The two live screens, overlapping, like the home page scene. */}
          <div aria-hidden className="relative mx-auto flex h-[400px] w-full max-w-[520px] items-center justify-center [--s:0.42] sm:h-[480px] sm:[--s:0.5] lg:h-[640px] lg:[--s:0.66]">
            <div className="absolute left-1/2 top-1/2 -translate-y-[54%] translate-x-[-14%] rotate-[5deg] opacity-95">
              <Phone><WordStudyScreen /></Phone>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-[92%] -translate-y-[44%] -rotate-[4deg]">
              <Phone><ReaderScreen /></Phone>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 2. Who it's for ─────────────────────────────────────────────────────── */

const ICONS: Record<string, ReactNode> = {
  understand: <path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z" />,
  neil: <path d="M15 10l5-3v10l-5-3zM3 7h12v10H3z" />,
  rhythm: <path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4M8.5 15l2 2 4-4" />,
  journal: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
}

function ReadersSection() {
  return (
    <section id="readers" className="bg-[var(--br-bg-2)]">
      <div className="br-container pt-16 pb-20 md:pt-20 md:pb-[120px]">
        <SectionHead eyebrow={readers.eyebrow} title={readers.heading} intro={readers.intro} />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-[24px]">
          {readers.values.map((p, i) => (
            <Reveal key={p.title} delay={i * 90} className="h-full">
              <div className="flex h-full flex-col rounded-[var(--br-card-radius)] bg-white p-6 [box-shadow:var(--br-card-shadow)] md:p-7">
                <span style={{ color: GREEN }}>
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[p.icon]}</svg>
                </span>
                <h3 className="mt-4 text-[20px] font-semibold leading-snug text-[var(--br-ink)] md:text-[22px]">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-normal text-[var(--br-muted)] md:text-base">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-16 br-data text-[13px] uppercase tracking-[0.14em] text-[var(--br-muted)] md:mt-20 md:text-[15px]">What readers say on the App Store</p>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-[24px]">
          {readers.reviews.map((r, i) => (
            <Reveal key={r.who} delay={i * 90} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-[var(--br-card-radius)] border border-[#e5dcd1] p-6 md:p-7" style={{ background: CREAM }}>
                <div>
                  <span aria-hidden className="block text-[44px] leading-[0.6]" style={{ color: ORANGE, ...heading }}>“</span>
                  <blockquote className="mt-4 text-[17px] leading-relaxed text-[var(--br-ink)] md:text-[18px]">{r.quote}</blockquote>
                </div>
                <figcaption className="br-data mt-5 text-[14px] text-[var(--br-muted)]">{r.who} · {r.date}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 3. The reader ───────────────────────────────────────────────────────── */

function ReaderSection() {
  return (
    <section id="reader" className="overflow-hidden" style={{ background: CREAM }}>
      <div className="br-container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-20">
        <div>
          <SectionHead eyebrow={reading.eyebrow} title={reading.heading} intro={reading.intro} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {reading.steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="h-full rounded-[var(--br-card-radius)] border border-[#e5dcd1] bg-white/70 p-5">
                    <p className="br-data text-[14px]" style={{ color: ORANGE }}>{s.n}</p>
                    <p className="mt-2 text-[19px] font-semibold text-[var(--br-ink)]">{s.title}</p>
                    <p className="mt-1 text-[15px] leading-normal text-[var(--br-muted)]">{s.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal>
            <div className="mt-10 flex items-baseline gap-4 border-t border-[#e5dcd1] pt-8">
              <StatCounters stats={[{ value: reading.stat.value, label: reading.stat.label, accent: ORANGE }]} className="!grid-cols-1 md:!grid-cols-1" />
            </div>
          </Reveal>
        </div>
        <div className="mx-auto [--s:0.62] sm:[--s:0.8] lg:[--s:0.96]">
          <Phone><ReaderScreen /></Phone>
        </div>
      </div>
    </section>
  )
}

/* ── 3b. Your notes ──────────────────────────────────────────────────────── */

function NotesSection() {
  return (
    <section id="notes" className="overflow-hidden bg-white">
      <div className="br-container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-20">
        <PlayInView className="order-2 mx-auto [--s:0.62] sm:[--s:0.8] lg:order-1 lg:[--s:0.96]">
          <div aria-hidden>
            <Phone><NoteWritingScreen /></Phone>
          </div>
        </PlayInView>
        <div className="order-1 lg:order-2">
          <SectionHead eyebrow={notes.eyebrow} title={notes.heading} intro={notes.intro} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {notes.steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="h-full rounded-[var(--br-card-radius)] border border-[#e5dcd1] p-5" style={{ background: CREAM }}>
                    <p className="br-data text-[14px]" style={{ color: ORANGE }}>{s.n}</p>
                    <p className="mt-2 text-[19px] font-semibold text-[var(--br-ink)]">{s.title}</p>
                    <p className="mt-1 text-[15px] leading-normal text-[var(--br-muted)]">{s.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ── 4. Deep Dive ────────────────────────────────────────────────────────── */

function DeepDiveSection() {
  return (
    <section id="deep-dive" className="relative overflow-hidden text-[#f5f2ed]" style={{ background: CHAR }}>
      <div className="br-container py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-20">
          <div className="order-2 mx-auto [--s:0.62] sm:[--s:0.8] lg:order-1 lg:[--s:0.96]">
            <Phone><WordStudyScreen /></Phone>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHead dark eyebrow={deepDive.eyebrow} title={deepDive.heading} intro={deepDive.intro} />
            <Reveal>
              <StatCounters dark stats={deepDive.stats.map((s) => ({ ...s, accent: '#ef6c4a' }))} className="mt-12 !grid-cols-2 md:!grid-cols-2" />
            </Reveal>
          </div>
        </div>

        {/* The system that wrote it: a pipeline the data flows through. */}
        <Reveal>
          <div className="mt-16 rounded-[var(--br-card-radius)] border border-white/15 bg-white/[0.03] p-6 md:mt-24 md:p-10">
            <Eyebrow color="#7ed3ae">The system behind it</Eyebrow>
            <p className="mt-3 max-w-3xl text-[17px] text-white/75 md:text-[19px]">
              I designed the system that wrote the library: parallel AI agent sessions pulling from a shared queue, writing in Neil’s voice, then rounds of checking and rewriting before anything shipped.
            </p>
            <div className="relative mt-10">
              <div aria-hidden className="absolute left-[9%] right-[9%] top-[22px] hidden h-px bg-white/20 md:block">
                <span className="uf-flow absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#7ed3ae] shadow-[0_0_14px_#7ed3ae]" />
                <span className="uf-flow absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#7ed3ae] shadow-[0_0_14px_#7ed3ae] [animation-delay:-2s]" />
                <span className="uf-flow absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#7ed3ae] shadow-[0_0_14px_#7ed3ae] [animation-delay:-4s]" />
              </div>
              <ol className="relative grid gap-6 md:grid-cols-4">
                {deepDive.pipeline.map((s, i) => (
                  <li key={s.title} className="flex items-start gap-4 md:flex-col md:items-center md:text-center">
                    <span className="br-data flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#7ed3ae] bg-[#1c1a17] text-[15px] text-[#7ed3ae]">{i + 1}</span>
                    <span>
                      <span className="block text-[18px] font-semibold md:mt-2">{s.title}</span>
                      <span className="mt-1 block text-[15px] text-white/65">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ── 5. Book guides ──────────────────────────────────────────────────────── */

function BookRow({ items, reverse = false }: { items: typeof BOOKS; reverse?: boolean }) {
  const all = [...items, ...items]
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <ul className={`uf-marquee flex shrink-0 gap-3 pr-3 ${reverse ? '[animation-direction:reverse]' : ''}`} aria-hidden>
        {all.map(([slug, name], i) => (
          <li key={i} className="relative h-[110px] w-[132px] shrink-0 overflow-hidden rounded-[10px] md:h-[150px] md:w-[180px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/unfold/books/${slug}.webp`} alt="" loading="lazy" decoding="async" width={264} height={220} className="h-full w-full object-cover" />
            <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.65) 100%)' }} />
            <span className="absolute bottom-2 left-3 text-[15px] leading-none text-white md:text-[19px]" style={{ fontFamily: 'var(--uf-display)' }}>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function BooksSection() {
  const half = Math.ceil(BOOKS.length / 2)
  return (
    <section id="books" className="overflow-hidden bg-[var(--br-bg-2)]">
      <div className="br-container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-20">
        <div>
          <SectionHead eyebrow={books.eyebrow} title={books.heading} intro={books.intro} />
          <Reveal>
            <StatCounters stats={[{ value: 66, label: 'book guides, one for every book of the Bible', accent: ORANGE }]} className="mt-10 !grid-cols-1 md:!grid-cols-1" />
          </Reveal>
        </div>
        <PlayInView className="mx-auto [--s:0.62] sm:[--s:0.8] lg:[--s:0.96]">
          <div aria-hidden>
            <Phone><PullToGuideScreen /></Phone>
          </div>
        </PlayInView>
      </div>
      <div className="flex flex-col gap-3 pb-16 md:pb-24">
        <BookRow items={BOOKS.slice(0, half)} />
        <BookRow items={BOOKS.slice(half)} reverse />
        <p className="sr-only">Header photographs for all 66 books of the Bible, from Genesis to Revelation.</p>
      </div>
    </section>
  )
}

/* ── 6. How it shipped ───────────────────────────────────────────────────── */

function ShippedSection() {
  return (
    <section id="shipped" className="bg-white">
      <div className="br-container py-16 md:py-24">
        <SectionHead eyebrow={shipped.eyebrow} title={shipped.heading} intro={shipped.intro} />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {shipped.steps.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 80} className="h-full">
                <div className="relative h-full rounded-[var(--br-card-radius)] bg-[var(--br-bg-2)] p-6">
                  <p className="br-data text-[14px]" style={{ color: GREEN }}>{s.n}</p>
                  <p className="mt-3 text-[19px] font-semibold leading-snug text-[var(--br-ink)]">{s.title}</p>
                  <p className="mt-2 text-[15px] leading-normal text-[var(--br-muted)]">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-16 md:mt-20">
          <Eyebrow color={GREEN}>The road to the store</Eyebrow>
          <ol className="relative mt-8 flex flex-col gap-9 border-l-2 border-[var(--br-line)] pl-8 md:ml-2">
            {shipped.timeline.map((t, i) => (
              <li key={t.date} className="relative">
                <span className="absolute -left-[41px] top-[6px] h-4 w-4 rounded-full border-[3px] border-white" style={{ background: i === shipped.timeline.length - 2 ? GREEN : i === 1 ? ORANGE : '#b4b5bc', boxShadow: '0 0 0 1px #dcdce1' }} />
                <Reveal delay={i * 80}>
                  <p className="br-data text-[15px] text-[var(--br-muted)] md:text-[17px]">{t.date}</p>
                  <p className="mt-1 max-w-2xl text-[18px] leading-snug text-[var(--br-ink)] md:text-[21px]">{t.event}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ── 7. Outcomes ─────────────────────────────────────────────────────────── */

function OutcomesSection() {
  return (
    <section id="outcomes" className="relative overflow-hidden text-[#f5f2ed]" style={{ background: CHAR }}>
      <div className="br-container py-16 md:py-24">
        <SectionHead dark title={outcomes.heading} intro={outcomes.intro} />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.stats.map((s) => (
            <div key={s.label} className="border-t border-white/20 pt-6">
              <StatCounters dark stats={[{ value: s.value, decimals: s.decimals, suffix: s.suffix, label: s.label, accent: '#7ed3ae' }]} className="!grid-cols-1 md:!grid-cols-1" />
              <p className="mt-3 text-[15px] leading-normal text-white/60">{s.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-3">
          {outcomes.credits.map((c, i) => (
            <Reveal key={c.who} delay={i * 90}>
              <div className="h-full rounded-[var(--br-card-radius)] border border-white/15 bg-white/[0.04] p-6 md:p-7">
                <p className="text-[19px] font-semibold">{c.who}</p>
                <p className="mt-2 text-[15px] leading-normal text-white/70 md:text-base">{c.did}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 rounded-[var(--br-card-radius)] p-6 sm:flex-row sm:items-center sm:justify-between md:p-10" style={{ background: GREEN }}>
          <div className="flex items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/unfold/brand/unfold-mark-400.webp" alt="" loading="lazy" width={200} height={200} className="h-[64px] w-[64px] rounded-[16px] ring-2 ring-white/40 md:h-[80px] md:w-[80px] md:rounded-[20px]" />
            <div>
              <p className="br-data text-[13px] uppercase tracking-[0.14em] text-white/80">Still shipping</p>
              <p className="mt-1 text-[24px] font-medium leading-tight text-white md:text-[30px]" style={heading}>Live on the App Store</p>
            </div>
          </div>
          <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-white px-6 py-3 text-[16px] font-medium text-[#1c1a17] transition-transform hover:scale-[0.97] sm:self-auto">
            Get Unfold <span aria-hidden>↗</span>
            <span className="sr-only">(opens the App Store in a new tab)</span>
          </a>
        </div>
        <p className="mt-8 text-[13px] leading-relaxed text-white/45">{scriptureCredit}</p>
      </div>
    </section>
  )
}

export function UnfoldCaseStudy() {
  return (
    <article className={`br-article ${ufFontVars}`} style={{ background: CREAM }}>
      <SectionNav items={NAV_ITEMS} />
      <OverviewSection />
      <ReadersSection />
      <ReaderSection />
      <NotesSection />
      <DeepDiveSection />
      <BooksSection />
      <ShippedSection />
      <OutcomesSection />
    </article>
  )
}
