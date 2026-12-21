'use client'

import { useEffect } from 'react'

/**
 * For sideways carousels: their images are `loading="lazy"`, so nothing is
 * fetched at page load. Once the row is about a screen away this asks for all
 * of them at once, so a swipe never slides an empty card into view (a plain
 * lazy image only starts loading after it has already appeared).
 */
export function useNearImages(ref: React.RefObject<HTMLElement | null>, rootMargin = '1000px 0px') {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        el.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
          img.loading = 'eager'
        })
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])
}
