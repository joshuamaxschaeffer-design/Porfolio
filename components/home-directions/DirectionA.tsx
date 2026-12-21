import { FlagshipBaserate } from '@/components/blocks/home/FlagshipBaserate'
import { FlagshipPanda } from '@/components/blocks/home/FlagshipPanda'
import { SecondaryRow } from '@/components/blocks/home/SecondaryRow'
import { HomeAboutCta } from '@/components/blocks/home/HomeAboutCta'
import { HeroA } from './HeroA'
import { ReelBand } from './ReelBand'
import { UnfoldFeature } from './UnfoldFeature'

/**
 * Direction A, "Evolve". The live home page, kept recognizable, with life
 * added where it counts: letters rise in, one plain positioning line, a muted
 * showreel that expands on scroll, and Unfold leading the flagships. Lowest
 * risk to ship, because everything below Unfold is the existing page.
 */
export function DirectionA() {
  return (
    <>
      <HeroA />
      <ReelBand />
      <div className="h-10 md:h-16" />
      <UnfoldFeature index="01" />
      <FlagshipBaserate />
      <FlagshipPanda />
      <SecondaryRow />
      <HomeAboutCta />
    </>
  )
}
