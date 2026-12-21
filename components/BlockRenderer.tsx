import dynamic from 'next/dynamic'
import { HeroBlock } from './blocks/HeroBlock'
import { TextSectionBlock } from './blocks/TextSectionBlock'
import { ImageBlock } from './blocks/ImageBlock'
import { ImageGridBlock } from './blocks/ImageGridBlock'
import { SpacerBlock } from './blocks/SpacerBlock'
import { FeaturedWorkBlock } from './blocks/FeaturedWorkBlock'
import { CaseStudyGridBlock } from './blocks/CaseStudyGridBlock'
import { LogoWallBlock } from './blocks/LogoWallBlock'
import { LifecycleSectionBlock } from './blocks/LifecycleSectionBlock'
import { CapabilitiesBlock } from './blocks/CapabilitiesBlock'
import { ValuesBlockBlock } from './blocks/ValuesBlockBlock'
import { CTABlock } from './blocks/CTABlock'
import { MotionImageBlockRenderer } from './blocks/MotionImageBlockRenderer'
import { LottieBlockRenderer } from './blocks/LottieBlockRenderer'
import { MarqueeLogosBlockRenderer } from './blocks/MarqueeLogosBlockRenderer'
import { HomeFlagshipBaserateBlock } from './blocks/HomeFlagshipBaserateBlock'
import { HomeFlagshipPandaBlock } from './blocks/HomeFlagshipPandaBlock'
import { HomeSecondaryRowBlock } from './blocks/HomeSecondaryRowBlock'
import { HomeHeroBlock } from './blocks/HomeHeroBlock'
import { HomeAboutCtaBlock } from './blocks/HomeAboutCtaBlock'

// Each case study is a page's worth of code. Loading them on demand keeps one
// study's scripts out of the others' (and out of the home page's) downloads.
// They still render on the server, so the HTML arrives complete.
const BaserateCaseStudyBlock = dynamic(() => import('./blocks/BaserateCaseStudyBlock').then((m) => m.BaserateCaseStudyBlock))
const PandaCaseStudyBlock = dynamic(() => import('./blocks/PandaCaseStudyBlock').then((m) => m.PandaCaseStudyBlock))
const WingstopCaseStudyBlock = dynamic(() => import('./blocks/WingstopCaseStudyBlock').then((m) => m.WingstopCaseStudyBlock))
const UnfoldCaseStudyBlock = dynamic(() => import('./blocks/UnfoldCaseStudyBlock').then((m) => m.UnfoldCaseStudyBlock))
const SamsungCaseStudyBlock = dynamic(() => import('./blocks/SamsungCaseStudyBlock').then((m) => m.SamsungCaseStudyBlock))
const CapabilitiesPageBlock = dynamic(() => import('./blocks/CapabilitiesPageBlock').then((m) => m.CapabilitiesPageBlock))

const blockComponents: Record<string, React.ComponentType<any>> = {
  hero: HeroBlock,
  textSection: TextSectionBlock,
  image: ImageBlock,
  imageGrid: ImageGridBlock,
  spacer: SpacerBlock,
  featuredWork: FeaturedWorkBlock,
  caseStudyGrid: CaseStudyGridBlock,
  logoWall: LogoWallBlock,
  lifecycleSection: LifecycleSectionBlock,
  capabilities: CapabilitiesBlock,
  values: ValuesBlockBlock,
  cta: CTABlock,
  // Advanced animation blocks
  motionImage: MotionImageBlockRenderer,
  lottie: LottieBlockRenderer,
  marqueeLogos: MarqueeLogosBlockRenderer,
  baserateCaseStudy: BaserateCaseStudyBlock,
  pandaCaseStudy: PandaCaseStudyBlock,
  wingstopCaseStudy: WingstopCaseStudyBlock,
  unfoldCaseStudy: UnfoldCaseStudyBlock,
  samsungCaseStudy: SamsungCaseStudyBlock,
  capabilitiesPage: CapabilitiesPageBlock,
  homeHero: HomeHeroBlock,
  homeFlagshipBaserate: HomeFlagshipBaserateBlock,
  homeFlagshipPanda: HomeFlagshipPandaBlock,
  homeSecondaryRow: HomeSecondaryRowBlock,
  homeAboutCta: HomeAboutCtaBlock,
}

interface BlockRendererProps {
  blocks: Array<{ blockType: string; id?: string; [key: string]: any }>
}

export function BlockRenderer({ blocks }: BlockRendererProps) {
  if (!blocks || blocks.length === 0) return null
  return (
    <>
      {blocks.map((block, i) => {
        const Component = blockComponents[block.blockType]
        if (!Component) {
          if (process.env.NODE_ENV === 'development') {
            console.warn(`No renderer registered for block type: ${block.blockType}`)
          }
          return null
        }
        return <Component key={block.id || i} {...block} />
      })}
    </>
  )
}
