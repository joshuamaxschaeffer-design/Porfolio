import type { CSSProperties } from 'react'

/**
 * The Psalms Book Breakdown, rebuilt in HTML from the app's BookBreakdown
 * component (header photo, BOOK BREAKDOWN eyebrow, ruled section labels,
 * tinted doodle and olive art) with the app's own text for Psalms
 * (client/constants/book-breakdown.ts). The body drifts like a slow read.
 * Authored at the app's 393 x 852 frame; wrap it in <Phone>.
 */

const ink = '#3a342e'
const bg = '#f5ede0'
const display: CSSProperties = { fontFamily: 'var(--uf-display)' }

const PSALMS = {
  summary:
    'Psalms is Israel\'s songbook \u2014 150 prayers and songs of praise, lament, thanksgiving, and trust. It gives words to every human emotion before God and points again and again to the coming Messiah.',
  jesus:
    'This was Jesus\' own prayer book \u2014 He sang these songs, and He is in them. Psalm 22 was on His lips as He died; Psalm 110\'s Lord now sits at the right hand; Psalm 16\'s holy one did not see decay. The suffering and the glory of Christ are both here, sung a thousand years early.',
  keyVerse: 'Psalm 23:1 \u2014 "The LORD is my shepherd, I lack nothing."',
  genre: 'Worship Poetry',
}

function Rule({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-[12px]" style={{ color: ink }}>
      <span className="h-px flex-1" style={{ background: ink, opacity: 0.5 }} />
      <span className="text-[15px] font-bold">{label}</span>
      <span className="h-px flex-1" style={{ background: ink, opacity: 0.5 }} />
    </div>
  )
}

export function BookBreakdownScreen({ scrollClassName = 'uf-browse', titleBottom = 40 }: { scrollClassName?: string; titleBottom?: number } = {}) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: bg, color: ink, '--sb': '#fff' } as CSSProperties}>
      <div className={scrollClassName}>
        <div className="relative h-[293px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/unfold/app/psalms-header.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.6) 100%)' }} />
          <div className="absolute left-[20px] text-white" style={{ bottom: titleBottom }}>
            <p className="text-[13px] uppercase tracking-[0.12em]">The book of</p>
            <p className="text-[54px] leading-[1]" style={display}>Psalms</p>
          </div>
          <p className="absolute bottom-[12px] left-[20px] text-[12px] font-bold tracking-[0.14em] text-white/90">BOOK BREAKDOWN</p>
        </div>

        <div className="relative px-[24px] pb-[60px] pt-[18px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/unfold/app/olive-2.webp" alt="" loading="lazy" decoding="async" className="pointer-events-none absolute -left-[128px] -top-[30px] w-[235px] rotate-[15deg] opacity-20" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/unfold/app/open-bible.webp" alt="" loading="lazy" decoding="async" className="mx-auto block h-[150px] w-[150px] opacity-80" />
          <div className="mt-[8px]"><Rule label="Summary" /></div>
          <p className="mt-[12px] text-[17px] leading-[28px]">{PSALMS.summary}</p>
          <div className="mt-[26px]"><Rule label="Where is Jesus in Psalms?" /></div>
          <p className="mt-[12px] text-[17px] leading-[28px]">{PSALMS.jesus}</p>
          <div className="mt-[26px]"><Rule label="Key Verse" /></div>
          <p className="mt-[12px] text-[17px] leading-[28px]">{PSALMS.keyVerse}</p>
          <div className="mt-[26px]"><Rule label="Genre" /></div>
          <p className="mt-[12px] text-[17px] leading-[28px]">{PSALMS.genre}</p>
        </div>
      </div>
    </div>
  )
}
