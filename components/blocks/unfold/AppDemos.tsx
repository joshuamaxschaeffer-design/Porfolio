import type { CSSProperties } from 'react'
import { C, I, Icon, TabBar } from '@/components/home-directions/UnfoldPhones'
import { BookBreakdownScreen } from './BookBreakdownScreen'

/**
 * Two interactions from the shipped Unfold app, rebuilt in HTML and played as
 * CSS loops (keyframes "ufp-" and "ufn-" in globals.css). Both are authored at
 * the app's 393 x 852 frame; wrap them in <Phone>, and in <PlayInView> so they
 * start when scrolled to and pause off screen.
 *
 * Motion is matched to the app's code (LegacyCo/unfold-bible-app,
 * client/screens/ReadingScreen.tsx, client/components/VerseActionTray.tsx,
 * client/screens/NoteSheetScreen.tsx):
 *  - Book guide: the guide page sits UNDER the chapter at all times. Pulling
 *    down at the top of a chapter bounces the text down and uncovers the
 *    taller photo and the BOOK BREAKDOWN label (reader window 238, guide
 *    photo 293). Releasing past 45pt opens it: the chapter slides a full
 *    screen down in 320ms, ease-out cubic, and the pills give way to a back
 *    button that slides in 24px from the right. Back snaps the guide to its
 *    top and slides the chapter up again in 300ms.
 *  - Notes: tap a verse (tint rgba(219,74,43,0.12)), the action tray rises
 *    (33% of the screen, 320ms), tap Journal, a note opens with the verse as
 *    its title and quoted in a serif card, cursor below it and the keyboard
 *    up. It saves as you type; the check ends editing; back returns to the
 *    chapter, where the verse now carries an orange underline.
 *
 * Scripture: NASB text bundled in the app (assets/bible/nasb.json, Psalm 23).
 * The typed note is an example of a reader's note, not a real user's.
 */

const display: CSSProperties = { fontFamily: 'var(--uf-display)' }

export const PSALM_23 = {
  headings: ['The Lord, the Psalmist’s Shepherd.', 'A Psalm of David.'],
  verses: [
    { n: 1, text: 'The Lord is my shepherd, I will not be in need.' },
    { n: 2, text: 'He lets me lie down in green pastures; He leads me beside quiet waters.' },
    { n: 3, text: 'He restores my soul; He guides me in the paths of righteousness For the sake of His name.' },
    { n: 4, text: 'Even though I walk through the valley of the shadow of death, I fear no evil, for You are with me; Your rod and Your staff, they comfort me.' },
    { n: 5, text: 'You prepare a table before me in the presence of my enemies; You have anointed my head with oil; My cup overflows.' },
  ],
}

/** "Explore | Psalms 23" pill + search and type buttons, on the header photo. */
function ReadingPills({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute left-[14px] right-[14px] top-[58px] z-30 flex items-center justify-between text-white ${className}`}>
      <div className="flex items-center gap-2 rounded-full bg-black/35 px-3 py-[7px] text-[14px] backdrop-blur">
        <span className="h-[14px] w-[14px] rounded-full border-2 border-[#7ed3ae]" />
        Explore <span className="h-[14px] w-px bg-white/40" /> Psalms 23
      </div>
      <div className="flex gap-2">
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-black/35"><Icon d={I.search} size={17} /></span>
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-black/35"><Icon d={I.type} size={17} /></span>
      </div>
    </div>
  )
}

function ChapterBody({ verseClass = '', tapClass = '' }: { verseClass?: string; tapClass?: string }) {
  return (
    <div className="px-[20px] pb-[200px]" style={{ background: C.cream, color: C.text }}>
      <p className="pt-[24px] text-[28px] leading-[34px]" style={display}>Chapter 23</p>
      {PSALM_23.headings.map((h) => (
        <p key={h} className="mt-[14px] text-[13px] uppercase tracking-[0.06em]" style={{ color: C.text2 }}>{h}</p>
      ))}
      <p className="mt-[10px] text-[18px] leading-[31px]">
        {PSALM_23.verses.map((v) => (
          <span key={v.n} className={v.n === 1 ? `${verseClass} rounded-[3px]` : undefined}>
            {v.n === 1 && tapClass && (
              <span aria-hidden className="relative inline-block h-0 w-0 align-top">
                <span className={`${tapClass} absolute left-[60px] top-[-6px] h-[44px] w-[44px] rounded-full`} style={{ background: 'rgba(219,74,43,0.35)' }} />
              </span>
            )}
            <sup className="mr-[3px] text-[10px]" style={{ color: C.text2 }}>{v.n}</sup>
            {v.text}{' '}
          </span>
        ))}
      </p>
    </div>
  )
}

/* ── Pull down to open the book guide ─────────────────────────────────── */

export function PullToGuideScreen() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: '#f5ede0', '--sb': '#fff' } as CSSProperties}>
      {/* The guide page, always underneath. Title sits where the reader's does,
          so at rest the chapter's header window shows exactly this. */}
      <BookBreakdownScreen scrollClassName="ufp-scroll" titleBottom={69} />

      {/* The chapter sheet: a clear window over the photo, then the text. */}
      <div className="ufp-sheet absolute inset-x-0 top-0 z-10 h-[1400px]">
        <div className="h-[238px]" />
        <ChapterBody />
      </div>

      {/* Pills while reading; a back button once the guide is open. */}
      <ReadingPills className="ufp-pills" />
      <span className="ufp-back absolute left-[14px] top-[58px] z-30 flex h-[38px] w-[38px] items-center justify-center rounded-full bg-black/35 text-white backdrop-blur">
        <Icon d={I.back} size={18} />
        <span className="ufp-backtap absolute inset-[-4px] rounded-full" style={{ background: 'rgba(255,255,255,0.45)' }} />
      </span>

      {/* The reader's finger. */}
      <span aria-hidden className="ufp-finger absolute left-[170px] top-[330px] z-40 h-[54px] w-[54px] rounded-full border-2 border-white/80" style={{ background: 'rgba(58,52,46,0.22)', boxShadow: '0 6px 20px rgba(0,0,0,0.25)' }} />

      <TabBar active={1} />
    </div>
  )
}

/* ── Writing a note on a verse ─────────────────────────────────────────── */

// Example text for the demo note (not a real reader's note).
const NOTE_TEXT = 'He leads, so I don’t have to carry tomorrow on my own. Read this again on Monday.'
const TYPE_START = 3.9 // seconds into the 14s loop
const TYPE_STEP = 0.03

const KEY_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

function Keyboard() {
  return (
    <div className="ufn-kb absolute inset-x-0 bottom-0 z-20 h-[291px] px-[3px] pt-[8px]" style={{ background: '#d4d6dc' }}>
      {KEY_ROWS.map((row, r) => (
        <div key={row} className="mb-[11px] flex justify-center gap-[6px]" style={{ paddingInline: r === 1 ? 18 : 0 }}>
          {r === 2 && <span className="mr-[8px] h-[42px] w-[42px] rounded-[5px] bg-[#adb1b9]" />}
          {row.split('').map((k) => (
            <span key={k} className="flex h-[42px] w-[33px] items-center justify-center rounded-[5px] bg-white text-[22px] text-black shadow-[0_1px_0_rgba(0,0,0,0.3)]">{k}</span>
          ))}
          {r === 2 && <span className="ml-[8px] h-[42px] w-[42px] rounded-[5px] bg-[#adb1b9]" />}
        </div>
      ))}
      <div className="flex gap-[6px] px-[3px]">
        <span className="flex h-[42px] w-[90px] items-center justify-center rounded-[5px] bg-[#adb1b9] text-[16px] text-black">123</span>
        <span className="h-[42px] flex-1 rounded-[5px] bg-white shadow-[0_1px_0_rgba(0,0,0,0.3)]" />
        <span className="flex h-[42px] w-[90px] items-center justify-center rounded-[5px] bg-[#adb1b9] text-[16px] text-black">return</span>
      </div>
    </div>
  )
}

function Tap({ className, style }: { className: string; style?: CSSProperties }) {
  return <span aria-hidden className={`${className} absolute z-50 h-[50px] w-[50px] rounded-full`} style={{ background: 'rgba(219,74,43,0.3)', ...style }} />
}

export function NoteWritingScreen() {
  const chars = Array.from(NOTE_TEXT)
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: C.cream, color: C.text, '--sb': '#fff' } as CSSProperties}>
      {/* Reader */}
      <div className="relative h-[238px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/unfold/app/psalms-header.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.55) 100%)' }} />
        <div className="absolute bottom-[14px] left-[20px] text-white">
          <p className="text-[13px] uppercase tracking-[0.12em]">The book of</p>
          <p className="text-[54px] leading-[1]" style={display}>Psalms</p>
        </div>
      </div>
      <ReadingPills />
      <ChapterBody verseClass="ufn-verse" tapClass="ufn-tap1" />

      {/* Verse action tray */}
      <div className="ufn-tray absolute inset-x-0 bottom-0 z-[35] h-[300px] rounded-t-[32px] px-[18px] pt-[10px] shadow-[0_-16px_40px_rgba(58,52,46,0.18)]" style={{ background: '#f6f5f3' }}>
        <div className="mx-auto h-[5px] w-[40px] rounded-full" style={{ background: '#e6e3df' }} />
        <div className="mt-[14px] flex items-center justify-between">
          <p className="text-[16px] font-medium" style={{ color: C.primary }}>Psalm 23:1</p>
          <div className="flex gap-[8px]" style={{ color: C.text }}>
            {[I.updown, I.info, I.close].map((d) => (
              <span key={d} className="flex h-[32px] w-[32px] items-center justify-center rounded-full" style={{ background: '#eeecea' }}><Icon d={d} size={15} /></span>
            ))}
          </div>
        </div>
        <div className="mt-[18px] flex gap-[12px]">
          {['#FDE68A', '#BBF7D0', '#BAE6FD', '#FBCFE8', '#FED7AA'].map((c) => (
            <span key={c} className="h-[32px] w-[32px] rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="mt-[20px] grid grid-cols-4 gap-[8px]">
          {[
            { d: I.pen, l: 'Journal' },
            { d: I.copy, l: 'Copy' },
            { d: I.send, l: 'Share' },
            { d: I.scope, l: 'Deep Dive' },
          ].map((t) => (
            <span key={t.l} className="flex flex-col items-center gap-[6px] rounded-[12px] p-[12px] text-[12px] font-medium" style={{ background: '#eeecea', color: C.text }}>
              <Icon d={t.d} size={16} />
              {t.l}
            </span>
          ))}
        </div>
        <Tap className="ufn-tap2" style={{ left: 30, top: 128 }} />
      </div>

      {/* Note sheet */}
      <div className="ufn-note absolute inset-x-0 bottom-0 top-[54px] z-40 rounded-t-[14px] bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.2)]" style={{ '--sb': C.text } as CSSProperties}>
        <div className="mx-auto mt-[6px] h-[5px] w-[36px] rounded-full bg-[#d8d5d1]" />
        <div className="flex items-center justify-between px-[16px] pt-[10px]" style={{ color: C.text }}>
          <span className="relative flex h-[34px] w-[34px] items-center justify-center"><Icon d={I.back} size={20} /><Tap className="ufn-tap4" style={{ left: -8, top: -8 }} /></span>
          <div className="flex items-center gap-[14px]">
            <Icon d={I.folder} size={19} />
            <Icon d={I.send} size={19} />
            <Icon d={I.more} size={22} />
            <span className="ufn-check relative flex h-[32px] w-[32px] items-center justify-center rounded-full text-white" style={{ background: C.primary }}>
              <Icon d={I.check} size={18} />
              <Tap className="ufn-tap3" style={{ left: -9, top: -9 }} />
            </span>
          </div>
        </div>
        <div className="px-[22px] pt-[18px]">
          <p className="flex items-center gap-[6px] text-[12px]" style={{ color: C.text2 }}>
            <Icon d={I.quote} size={13} /> Scripture <span className="mx-[4px]" /> <Icon d={I.cal} size={13} /> December 22, 2026
          </p>
          <p className="mt-[10px] text-[24px] leading-[32px]" style={display}>Psalm 23:1</p>
          <p className="mt-[14px] rounded-[8px] p-[14px] text-[17px] leading-[28px]" style={{ background: '#f6f5f3', fontFamily: 'var(--uf-serif)' }}>
            “The Lord is my shepherd, I will not be in need.” <span style={{ color: C.text2 }}>Psalm 23:1</span>
          </p>
          <p className="mt-[16px] text-[16px] font-medium leading-[31px]">
            {chars.map((ch, i) => (
              <span key={i} className="ufn-ch" style={{ animationDelay: `${(TYPE_START + i * TYPE_STEP).toFixed(3)}s` }}>{ch}</span>
            ))}
            <span className="ufn-caret ml-[1px] inline-block h-[20px] w-[2px] translate-y-[4px]" style={{ background: C.primary }} />
          </p>
        </div>

        {/* toolbar riding the keyboard */}
        <div className="ufn-kb absolute inset-x-[12px] bottom-[299px] z-30 flex h-[40px] items-center gap-[16px] rounded-[32px] border bg-white px-[14px] text-[14px]" style={{ borderColor: '#e6e3df', color: C.text }}>
          <span className="rounded-full px-[8px] py-[2px] font-medium" style={{ background: '#f6f5f3' }}>+ Verse</span>
          <span className="font-bold">Aa</span>
          <Icon d={I.image} size={17} />
          <Icon d={I.clip} size={17} />
          <Icon d={I.link} size={17} />
          <Icon d={I.mic} size={17} />
        </div>
        <Keyboard />
      </div>

      <TabBar active={1} />
    </div>
  )
}
