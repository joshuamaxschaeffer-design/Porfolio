'use client'

import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

/**
 * Bento tile with a soft light that follows the cursor across its surface and
 * a 1px rim that brightens near the pointer. Pure CSS vars, no re-renders.
 */
export function GlowCard({
  href,
  children,
  className = '',
  style,
  label,
}: {
  href: string
  children: ReactNode
  className?: string
  style?: CSSProperties
  label: string
}) {
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Link
      href={href}
      aria-label={label}
      onPointerMove={onMove}
      className={`group relative isolate block overflow-hidden rounded-[22px] ring-1 ring-white/10 transition-transform duration-500 ease-out hover:-translate-y-1 ${className}`}
      style={{ '--mx': '50%', '--my': '50%', ...style } as CSSProperties}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--mx) var(--my), rgba(255,255,255,0.14), transparent 45%)' }}
      />
    </Link>
  )
}
