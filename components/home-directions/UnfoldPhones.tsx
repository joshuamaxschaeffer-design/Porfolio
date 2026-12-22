import type { CSSProperties, ReactNode } from 'react'
import { neilNote, reader, wordStudy } from './unfoldAppContent'

/**
 * Two live Unfold screens, rebuilt in HTML from the app's design system
 * (theme.ts colors, Archivo Black / DM Sans / Crimson Text / Noto Serif for Greek)
 * and filled with the app's real content. Rendered as DOM, so they stay sharp
 * at any pixel density and weigh a few KB instead of a screenshot.
 *
 * Motion is a scripted interaction on a loop (pure CSS, see globals.css
 * "uf-" keyframes): in the reader, verse 2 is tapped and Neil's note slides
 * up; in the word study, the occurrence cards slide by. Everything holds a
 * still frame under prefers-reduced-motion.
 *
 * Screens are authored at the app's 393 x 852 frame and scaled with --s.
 */

export const C = {
  primary: '#db4a2b',
  text: '#3a342e',
  text2: '#73685c',
  cream: '#fff6e8',
  linen: '#f5ede0',
  border: '#e5dcd1',
  dRoot: '#1c1a17',
  dCard: '#262420',
  dSec: '#302e29',
  dText: '#f5f2ed',
  dText2: '#a8a29e',
}
const display: CSSProperties = { fontFamily: 'var(--uf-display)' }
const body: CSSProperties = { fontFamily: 'var(--uf-body)' }

export function Phone({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  // 393 x 852 screen + 12px bezel. Outer box is sized by --s so layout
  // flows around the scaled phone.
  return (
    <div
      className={className}
      style={{ width: 'calc(417px * var(--s))', height: 'calc(876px * var(--s))', ...style }}
    >
      <div
        className="relative origin-top-left overflow-hidden rounded-[58px] bg-[#0d0c0b] p-[12px] shadow-[0_40px_90px_rgba(0,0,0,0.55)] ring-1 ring-white/15"
        style={{ width: 417, height: 876, transform: 'scale(var(--s))' }}
      >
        <div className="relative h-[852px] w-[393px] overflow-hidden rounded-[46px]" style={body}>
          {children}
          {/* dynamic island + status bar */}
          <div className="absolute left-1/2 top-[11px] z-50 h-[34px] w-[124px] -translate-x-1/2 rounded-full bg-black" />
          <div className="absolute left-[34px] top-[18px] z-50 text-[16px] font-semibold" style={{ color: 'var(--sb, #fff)' }}>9:41</div>
          <div className="absolute right-[30px] top-[21px] z-50 h-[13px] w-[26px] rounded-[4px] border-2 opacity-90" style={{ borderColor: 'var(--sb, #fff)' }}>
            <div className="m-[1.5px] h-[6px] w-[17px] rounded-[1.5px]" style={{ background: 'var(--sb, #fff)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function Icon({ d, size = 20, color = 'currentColor' }: { d: string; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  )
}
export const I = {
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  back: 'M19 12H5M12 19l-7-7 7-7',
  bookmark: 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',
  home: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  book: 'M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z',
  journal: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 8h6M9 12h6M9 16h4',
  share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  note: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5',
  close: 'M18 6L6 18M6 6l12 12',
  type: 'M4 7V5h16v2M9 19h6M12 5v14',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z',
  scope: 'M10 10l-6 3 1 3 6-3zM11 13l9-5-2-5-9 5zM12 14v7M9 21l3-7 3 7',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01',
  updown: 'M7 15l5 5 5-5M7 9l5-5 5 5',
  folder: 'M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  check: 'M5 12.5l4.5 4.5L19 7',
  quote: 'M7 7h4v6H7l-1 4M15 7h4v6h-4l-1 4',
  cal: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',
  image: 'M4 5h16v14H4zM4 16l5-5 5 5 2-2 4 4M15.5 9.5h.01',
  clip: 'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  mic: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
}

export function TabBar({ active }: { active: 0 | 1 | 2 }) {
  const tabs = [
    { label: 'HOME', d: I.home },
    { label: 'BIBLE', d: I.book },
    { label: 'JOURNAL', d: I.journal },
  ]
  return (
    <div className="absolute inset-x-[18px] bottom-[16px] z-30 flex h-[66px] items-center justify-around rounded-full border px-2 backdrop-blur-md" style={{ background: 'rgba(255,246,232,0.88)', borderColor: C.border }}>
      {tabs.map((t, i) => (
        <div key={t.label} className="flex h-[52px] w-[82px] flex-col items-center justify-center gap-1 rounded-full" style={{ background: i === active ? C.linen : 'transparent', color: C.text }}>
          <Icon d={t.d} size={18} />
          <span className="text-[10px] font-medium tracking-wide">{t.label}</span>
        </div>
      ))}
    </div>
  )
}

/** Reader, light theme, scrolled partway into the chapter. The note verse is tapped and Neil's note rises. */
export function ReaderScreen() {
  return (
    <div className="absolute inset-0" style={{ background: C.cream, color: C.text, '--sb': '#fff' } as CSSProperties}>
      {/* book header photo */}
      <div className="relative h-[240px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={reader.header} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.55) 100%)' }} />
        <div className="absolute left-[14px] right-[14px] top-[58px] flex items-center justify-between text-white">
          <div className="flex items-center gap-2 rounded-full bg-black/35 px-3 py-[7px] text-[14px] backdrop-blur">
            <span className="h-[14px] w-[14px] rounded-full border-2 border-[#7ed3ae]" />
            Explore <span className="h-[14px] w-px bg-white/40" /> {reader.book} {reader.chapter.replace('Chapter ', '')}
          </div>
          <div className="flex gap-2">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-black/35"><Icon d={I.search} size={17} /></span>
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-black/35"><Icon d={I.type} size={17} /></span>
          </div>
        </div>
        <div className="absolute bottom-[14px] left-[20px] text-white">
          <p className="text-[13px] uppercase tracking-[0.12em]">{reader.bookLabel}</p>
          <p className="text-[54px] leading-[1]" style={display}>{reader.book}</p>
        </div>
      </div>

      {/* chapter body, drifts up slowly like a read */}
      <div className="absolute inset-x-0 bottom-0 top-[240px] overflow-hidden">
      <div className="uf-read px-[20px] pt-[22px]">
        {reader.verses[0].n === 1 && (
          <>
            <p className="text-[30px] leading-none" style={display}>{reader.chapter}</p>
            <p className="mt-[18px] text-[13px] uppercase tracking-[0.06em]" style={{ color: C.text2 }}>{reader.heading}</p>
          </>
        )}
        <p className={`${reader.verses[0].n === 1 ? 'mt-[12px] ' : ''}text-[18px] leading-[31px]`}>
          {reader.verses.map((v) => (
            <span key={v.n} className={v.n === reader.noteVerse ? 'uf-verse rounded-[3px]' : undefined}>
              {v.n === reader.noteVerse && (
                // tap ripple, anchored to the start of the note verse
                <span aria-hidden className="relative inline-block h-0 w-0 align-top">
                  <span className="uf-tap absolute left-[18px] top-[-6px] h-[44px] w-[44px] rounded-full" style={{ background: 'rgba(219,74,43,0.35)' }} />
                </span>
              )}
              <sup className="mr-[3px] text-[10px]" style={{ color: C.text2 }}>{v.n}</sup>
              {v.text}{' '}
            </span>
          ))}
        </p>
      </div>
      {/* scrolled mid-chapter: earlier verses fade out under the header */}
      {reader.verses[0].n !== 1 && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[22px]" style={{ background: `linear-gradient(${C.cream}, rgba(255,246,232,0))` }} />
      )}
      </div>

      {/* Neil's note sheet */}
      <div className="uf-sheet absolute inset-x-0 bottom-0 z-40 h-[610px] rounded-t-[30px] px-[18px] pt-[12px] shadow-[0_-20px_50px_rgba(58,52,46,0.25)]" style={{ background: '#fffaf2' }}>
        <div className="mx-auto h-[5px] w-[40px] rounded-full" style={{ background: C.border }} />
        <span className="absolute right-[16px] top-[14px] flex h-[32px] w-[32px] items-center justify-center rounded-full" style={{ background: C.linen, color: C.text }}><Icon d={I.close} size={16} /></span>
        <div className="relative mt-[34px] h-[170px] overflow-hidden rounded-[16px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={neilNote.photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={neilNote.avatar} alt="" className="relative -mt-[30px] ml-[14px] h-[60px] w-[60px] rounded-full border-[3px] object-cover" style={{ borderColor: '#fffaf2' }} />
        <div className="mt-[8px] flex items-center gap-2 text-[15px]" style={{ color: C.text }}>
          <Icon d={I.note} size={16} /> {neilNote.label}
        </div>
        <div className="mt-[6px] flex items-center justify-between">
          <p className="min-w-0 flex-1 pr-[10px] text-[19px] font-bold leading-[24px]" style={{ color: C.primary }}>{neilNote.title}</p>
          <span className="flex h-[30px] shrink-0 w-[30px] items-center justify-center rounded-[8px]" style={{ background: C.linen, color: C.text2 }}><Icon d={I.share} size={15} /></span>
        </div>
        <p className="mt-[4px] text-[13px]" style={{ color: C.text2 }}>{neilNote.ref}</p>
        {neilNote.body.map((para, i) => (
          <p key={i} className={`${i ? 'mt-[10px]' : 'mt-[12px]'} text-[15.5px] leading-[25px]`} style={{ color: C.text }}>{para}</p>
        ))}
      </div>

      <TabBar active={1} />
    </div>
  )
}

/** Deep Dive word study, dark theme. Occurrence cards slide by on a loop. */
export function WordStudyScreen() {
  const occ = [...wordStudy.occurrences, wordStudy.occurrences[0]]
  return (
    <div className="absolute inset-0" style={{ background: C.dRoot, color: C.dText, '--sb': '#fff' } as CSSProperties}>
      <div className="flex items-center justify-between px-[16px] pt-[60px]">
        <span className="flex items-center gap-2 rounded-[8px] border px-[12px] py-[7px] text-[15px]" style={{ borderColor: C.dSec }}><Icon d={I.back} size={16} /> Back</span>
        <div className="flex gap-2">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full border" style={{ borderColor: C.dSec }}><Icon d={I.bookmark} size={15} /></span>
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full border" style={{ borderColor: C.dSec }}><Icon d={I.search} size={15} /></span>
        </div>
      </div>
      <div className="px-[16px] pt-[26px]">
        <p lang="grc" className="inline-block text-[84px] leading-[1.15]" style={{ fontFamily: 'var(--uf-greek)' }}>{wordStudy.lemma}</p>
        <p className="mt-[6px] text-[32px] leading-none" style={{ fontFamily: 'var(--uf-serif)' }}>{wordStudy.translit}</p>
        <p className="mt-[10px] text-[13px] leading-[17px]" style={{ color: C.dText2 }}>Pronunciation: {wordStudy.pronounce}<br />Occurs {wordStudy.freq} times</p>
      </div>
      <div className="mt-[22px] border-y px-[16px] py-[20px]" style={{ background: C.dSec, borderColor: '#3d3a36' }}>
        <p className="text-[19px] font-bold">{wordStudy.hook}</p>
        <p className="mt-[10px] text-[16px] leading-[25px]" style={{ color: C.dText2 }}>
          <em>{wordStudy.quick.lead}</em>{wordStudy.quick.rest}
          <span style={{ color: '#ef6c4a' }}>{wordStudy.quick.ref}</span>.
        </p>
      </div>
      <div className="px-[16px] pt-[22px]">
        <div className="flex items-baseline justify-between">
          <p className="text-[19px] font-bold">Throughout the Bible</p>
          <p className="text-[15px] font-medium">See All</p>
        </div>
      </div>
      <div className="mt-[14px] overflow-hidden pl-[16px]">
        <div className="uf-occ flex gap-[12px]" style={{ width: 'max-content' }}>
          {occ.map((o, i) => (
            <div key={i} className="h-[150px] w-[300px] shrink-0 rounded-[12px] p-[12px]" style={{ background: C.dCard }}>
              <p className="text-[14px]" style={{ color: C.dText2 }}>{o.label}</p>
              <p className="mt-[6px] line-clamp-4 text-[16.5px] leading-[24px]">{o.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-[16px] mt-[22px] border-t pt-[18px]" style={{ borderColor: '#3d3a36' }}>
        <p className="text-[19px] font-bold">{wordStudy.deepHeading}</p>
        <p className="mt-[8px] text-[16px] leading-[25px]" style={{ color: C.dText2 }}>{wordStudy.deep}</p>
      </div>
    </div>
  )
}
