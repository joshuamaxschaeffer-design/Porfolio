import Link from 'next/link'

export const OPTIONS = [
  { key: 'a', name: 'Evolve', note: 'Today’s page, alive. Reel and Unfold added, lowest risk to ship.' },
  { key: 'b', name: 'Index', note: 'Editorial and type-led. Cursor-reactive headline and a hover-preview work index.' },
  { key: 'c', name: 'Canvas', note: 'Dark product bento. Every tile moves. Boldest change.' },
  { key: 'pick', name: 'Your pick', note: 'B’s look with your tagline, today’s sections kept, Unfold second.' },
] as const

/** Floating pill to flip between the three directions while reviewing. Preview routes only. */
export function OptionSwitcher({ current }: { current: (typeof OPTIONS)[number]['key'] }) {
  return (
    <nav
      aria-label="Home page options"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#070e2c]/90 p-1 text-[13px] text-white shadow-[0_12px_30px_rgba(7,14,44,0.35)] backdrop-blur"
    >
      <Link href="/home-options" className="rounded-full px-3 py-2.5 text-white/60 hover:text-white">All</Link>
      {OPTIONS.map((o) => (
        <Link
          key={o.key}
          href={`/home-options/${o.key}`}
          aria-current={current === o.key ? 'page' : undefined}
          className={`rounded-full px-4 py-2.5 font-medium transition-colors ${current === o.key ? 'bg-white text-[#070e2c]' : 'hover:bg-white/10'}`}
        >
          {o.key === 'pick' ? '★' : o.key.toUpperCase()}<span className="hidden md:inline"> · {o.name}</span>
        </Link>
      ))}
    </nav>
  )
}
