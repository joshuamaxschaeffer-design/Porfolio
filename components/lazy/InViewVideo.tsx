'use client'

import { useEffect, useRef } from 'react'

/**
 * Silent looping clip that costs nothing until the visitor gets near it.
 *
 * - `preload="none"` in the HTML, so no clip competes with the first paint.
 * - Buffering starts one screen or so before it scrolls in (`nearMargin`).
 * - Plays only while on screen and pauses when it leaves, so off-screen clips
 *   never hold a video decoder.
 * - A clip hidden by a breakpoint (`display:none`) never intersects, so its
 *   file is never downloaded. (`autoPlay` would fetch it anyway.)
 * - Under prefers-reduced-motion it shows its poster / first frame, still.
 */
export function useInViewVideo(
  ref: React.RefObject<HTMLVideoElement | null>,
  { nearMargin = '800px 0px', threshold = 0.05 }: { nearMargin?: string; threshold?: number } = {},
) {
  useEffect(() => {
    const v = ref.current
    if (!v) return
    // Safari only honours muted autoplay when the property is set, not just the attribute.
    v.muted = true
    v.defaultMuted = true
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        near.disconnect()
        v.preload = still ? 'metadata' : 'auto'
        if (v.readyState === 0 && v.networkState !== v.NETWORK_LOADING) v.load()
      },
      { rootMargin: nearMargin },
    )
    // Inside a sideways carousel the clip itself is clipped until it slides in, so
    // watch the whole row instead and have the clip ready before it appears.
    near.observe(v.closest('[data-near-root]') ?? v)
    if (still) return () => near.disconnect()

    let visible = false
    const play = () => {
      if (visible && v.paused) v.play().catch(() => {})
    }
    const seen = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting
        if (visible) play()
        else if (!v.paused) v.pause()
      },
      { threshold },
    )
    seen.observe(v)
    // A browser may refuse the first play() before there is data; try again once there is.
    v.addEventListener('canplay', play)
    return () => {
      near.disconnect()
      seen.disconnect()
      v.removeEventListener('canplay', play)
    }
  }, [ref, nearMargin, threshold])
}

type InViewVideoProps = Omit<
  React.VideoHTMLAttributes<HTMLVideoElement>,
  'autoPlay' | 'muted' | 'preload' | 'playsInline'
> & { nearMargin?: string; threshold?: number }

export function InViewVideo({ nearMargin, threshold, loop = true, ...props }: InViewVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  useInViewVideo(ref, { nearMargin, threshold })
  return <video ref={ref} muted loop={loop} playsInline preload="none" {...props} />
}
