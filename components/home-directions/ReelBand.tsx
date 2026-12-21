import { ScrollVar } from './ScrollVar'
import { LoopVideo } from './LoopVideo'
import { reel } from './content'

/**
 * Muted autoplay showreel that grows to full width as it scrolls into view
 * (scale 0.88 to 1, radius 28px to 12px). Plays only while visible, has a
 * pause control, and shows the poster under reduced motion.
 */
export function ReelBand({ dark = false }: { dark?: boolean }) {
  const k = 'clamp(0, (var(--p) - 0.05) * 2.6, 1)'
  return (
    <ScrollVar as="section" className={dark ? 'bg-[#05070f] py-6 md:py-10' : 'py-6 md:py-10'}>
      <div className="home-container">
        <div
          className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0d14] shadow-[0_30px_80px_rgba(7,14,44,0.18)]"
          style={{
            transform: `scale(calc(0.88 + 0.12 * ${k}))`,
            borderRadius: `calc(28px - 16px * ${k})`,
            transformOrigin: '50% 0%',
          }}
        >
          <LoopVideo
            mp4={reel.mp4}
            webm={reel.webm}
            poster={reel.poster}
            label={reel.label}
            controls
            className="absolute inset-0 h-full w-full object-cover"
          />
          <p className="br-data pointer-events-none absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/85 backdrop-blur md:left-6 md:top-6">
            Reel · 2020 to 2026
          </p>
        </div>
      </div>
    </ScrollVar>
  )
}
