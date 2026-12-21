import type { Metadata } from 'next'
import { BRANDS } from '@/lib/brand'
import { HomePick } from '@/components/home-directions/HomePick'
import { OptionSwitcher } from '@/components/home-directions/OptionSwitcher'

/** Joshua's pick: B's look, his tagline, today's sections, Unfold second (preview route). */
export const metadata: Metadata = { title: 'Home option: your pick', robots: { index: false, follow: false } }

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ brand }))
}

export default function Page() {
  return (
    <>
      <HomePick />
      <OptionSwitcher current="pick" />
    </>
  )
}
