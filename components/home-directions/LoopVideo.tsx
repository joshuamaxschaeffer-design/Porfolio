'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Muted, looping, inline video that only plays while on screen and never
 * autoplays under prefers-reduced-motion (the poster shows instead). Optional
 * pause control, since anything that moves for more than 5 seconds needs one.
 */
export function LoopVideo({
  mp4,
  webm,
  poster,
  className,
  label,
  controls = false,
}: {
  mp4: string
  webm?: string
  poster?: string
  className?: string
  label?: string
  controls?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)
  const userPaused = useRef(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      userPaused.current = true
      setPaused(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.15 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
      setPaused(false)
    } else {
      userPaused.current = true
      v.pause()
      setPaused(true)
    }
  }

  return (
    <>
      <video
        ref={ref}
        className={className}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      >
        {webm && <source src={webm} type="video/webm" />}
        <source src={mp4} type="video/mp4" />
      </video>
      {controls && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? 'Play reel' : 'Pause reel'}
          className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/70"
        >
          {paused ? (
            <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden><path d="M0 0l14 8-14 8z" fill="currentColor" /></svg>
          ) : (
            <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden><path d="M0 0h4v16H0zM10 0h4v16h-4z" fill="currentColor" /></svg>
          )}
        </button>
      )}
    </>
  )
}
