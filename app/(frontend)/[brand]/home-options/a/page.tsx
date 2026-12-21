import type { Metadata } from 'next'
import { BRANDS } from '@/lib/brand'
import { DirectionA } from '@/components/home-directions/DirectionA'
import { OptionSwitcher } from '@/components/home-directions/OptionSwitcher'

/** Home page direction A (preview route, not linked from the site). */
export const metadata: Metadata = { title: 'Home option A', robots: { index: false, follow: false } }

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ brand }))
}

export default function Page() {
  return (
    <>
      <DirectionA />
      <OptionSwitcher current="a" />
    </>
  )
}
