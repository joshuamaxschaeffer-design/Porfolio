'use client'

import dynamic from 'next/dynamic'

/**
 * The interactive parts of the Baserate study, each downloaded only when the
 * page actually shows it. A visitor on another page, or one still at the NDA
 * gate, doesn't fetch them. Only components that were already client-side belong
 * here: moving a server section in would put its locked copy in a public script.
 */
export const ChallengeSection = dynamic(() => import('./ChallengeSection').then((m) => m.ChallengeSection))
export const OutcomesSection = dynamic(() => import('./OutcomesSection').then((m) => m.OutcomesSection))
export const ExplorationStack = dynamic(() => import('./ExplorationStack').then((m) => m.ExplorationStack))
export const ProductDeviceStage = dynamic(() => import('./ProductDeviceStage').then((m) => m.ProductDeviceStage))
export const AutoScrollCarousel = dynamic(() => import('./AutoScrollCarousel').then((m) => m.AutoScrollCarousel))
export const FeatureEcosystemIntro = dynamic(() => import('./FeatureEcosystemIntro').then((m) => m.FeatureEcosystemIntro))
export const ScalabilityTimeline = dynamic(() => import('./ScalabilityTimeline').then((m) => m.ScalabilityTimeline))
export const HandoffSection = dynamic(() => import('./handoff/HandoffSection').then((m) => m.HandoffSection))
export const AIPrototypingPanel = dynamic(() => import('./AIPrototypingPanel').then((m) => m.AIPrototypingPanel))
export const BrandingHero = dynamic(() => import('./branding/BrandingHero').then((m) => m.BrandingHero))
export const BrandShowcase = dynamic(() => import('./branding/BrandShowcase').then((m) => m.BrandShowcase))
export const B2BExploration = dynamic(() => import('./branding/B2BExploration').then((m) => m.B2BExploration))
