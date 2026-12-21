import type { Metadata } from 'next'
import { BRANDS } from '@/lib/brand'
import { DirectionB } from '@/components/home-directions/DirectionB'
import { OptionSwitcher } from '@/components/home-directions/OptionSwitcher'

/** Home page direction B (preview route, not linked from the site). */
export const metadata: Metadata = { title: 'Home option B', robots: { index: false, follow: false } }

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ brand }))
}

export default function Page() {
  return (
    <>
      <DirectionB />
      <OptionSwitcher current="b" />
    </>
  )
}
