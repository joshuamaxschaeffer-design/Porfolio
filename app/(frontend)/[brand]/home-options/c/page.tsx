import type { Metadata } from 'next'
import { BRANDS } from '@/lib/brand'
import { DirectionC } from '@/components/home-directions/DirectionC'
import { OptionSwitcher } from '@/components/home-directions/OptionSwitcher'

/** Home page direction C (preview route, not linked from the site). */
export const metadata: Metadata = { title: 'Home option C', robots: { index: false, follow: false } }

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ brand }))
}

export default function Page() {
  return (
    <>
      <DirectionC />
      <OptionSwitcher current="c" />
    </>
  )
}
