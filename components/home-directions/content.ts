/**
 * Home page directions (Dec 2026 exploration). Three candidate home pages that
 * share one set of facts, so whichever direction ships, the copy and the work
 * order stay the same. Preview only: these render at /home-options/{a,b,c}.
 *
 * Copy rules carried over from the Unfold case study: no em dashes, no
 * superlatives, precise attribution. KC made the Unfold logo, website and the
 * original app; Neil Broere owns Unfold. Never claim those for Joshua.
 * Numbers come from the case study data files (verified there).
 */

export const positioning = {
  name: 'Schaeffer',
  fullName: 'Joshua Schaeffer',
  role: 'Product and brand designer',
  /** Direction A: one line under the wordmark. */
  lineA: 'Product and brand designer. I design it, build it, and ship it.',
  /** Direction B: the big editorial headline, split into lines for the stagger. */
  headlineB: ['I design products,', 'then I build', 'and ship them.'],
  /** Direction C: short, three beats. */
  headlineC: ['Brand.', 'Product.', 'The build.'],
  proof:
    '13 years of product and brand work for Panda Express, Wingstop, Samsung and Baserate. In 2026 I redesigned, built and shipped an iOS app end to end.',
  now: 'Now live: Unfold, an iOS Bible app I redesigned and built end to end',
  disciplines: ['Strategy', 'Branding', 'UX', 'UI', 'Build', 'Launch'],
}

/** Joshua's pick, Dec 21 2026. Tagline in his words. */
export const pick = {
  headline: ['The whole product,', 'from branding', 'to implementation.'],
}

export const reel = {
  mp4: '/home-directions/reel.mp4',
  webm: '/home-directions/reel.webm',
  poster: '/home-directions/reel-poster.jpg',
  label: 'Reel: Unfold, Baserate, Wingstop, Panda Express',
}

export interface WorkItem {
  n: string
  title: string
  line: string
  role: string
  years: string
  href: string
  tags: string[]
  /** Accent used for hover fills and tiles. */
  accent: string
  /** Text color that reads on the accent. */
  onAccent: string
  image: string
  video?: string
}

/** Work order agreed Aug 2026: Unfold 1, Baserate 2, Panda 3, Wingstop 4. */
export const work: WorkItem[] = [
  {
    n: '01',
    title: 'Unfold',
    line: 'A Bible reading app, redesigned and shipped end to end by one designer directing a fleet of AI agents.',
    role: 'Product design and build',
    years: '2026',
    href: '/work/unfold',
    tags: ['Product Strategy', 'UX + UI', 'Full Build', 'App Store Launch'],
    accent: '#1c1a17',
    onAccent: '#f5f2ed',
    image: '/unfold/store/iphone-03.webp',
    video: '/unfold/onboarding/dunes.mp4',
  },
  {
    n: '02',
    title: 'Baserate',
    line: 'The investment operating system for family offices. Brand, UI and marketing site, 70+ features.',
    role: 'Lead Product and Brand Designer',
    years: '2022 to 2024',
    href: '/work/baserate',
    tags: ['Branding', 'UX', 'UI', 'Strategy'],
    accent: '#0A2A66',
    onAccent: '#ffffff',
    image: '/baserate/misc/phone-1.webp',
  },
  {
    n: '03',
    title: 'Panda Express',
    line: 'Lead designer on the app for the largest Asian dining brand in the US. 4.8 stars, 16M+ rewards members.',
    role: 'Lead Designer and Art Director',
    years: '2020 to 2022',
    href: '/work/panda-express',
    tags: ['Lead Design', 'Art Direction', 'UX', 'UI'],
    accent: '#D02B2E',
    onAccent: '#ffffff',
    image: '/panda/appstore/appstore-2.webp',
  },
  {
    n: '04',
    title: 'Wingstop',
    line: 'Flavor-first ordering, art directed across the app and web.',
    role: 'Lead Designer and Art Director',
    years: 'App + Digital',
    href: '/work/wingstop',
    tags: ['Lead Design', 'Art Direction', 'UX', 'UI'],
    accent: '#0a6b3e',
    onAccent: '#ffffff',
    image: '/wingstop/devices/two-devices.webp',
    video: '/wingstop/video/flavor-lemon-pepper.mp4',
  },
  {
    n: '05',
    title: 'Capabilities',
    line: 'Samsung, Mindbody, Coffee Bean and more. The full range across disciplines and form factors.',
    role: 'Selected work',
    years: '2013 to now',
    href: '/work/capabilities',
    tags: ['Design Systems', 'Brand', 'Motion', 'Web'],
    accent: '#eceae6',
    onAccent: '#070e2c',
    image: '/home/samsung/table.webp',
  },
]

export const unfold = {
  kicker: 'Flagship · Live on the App Store',
  title: 'Unfold',
  mark: '/unfold/brand/unfold-mark-168.webp',
  bgVideo: '/unfold/onboarding/dunes.mp4',
  paper: '/unfold/texture/paper-charcoal.webp',
  lead: 'A Bible reading app, redesigned and shipped end to end by one designer directing a fleet of AI agents.',
  scope: ['Product Strategy', 'UX + UI', 'Content Systems', 'Full Build', 'App Store Launch'],
  stats: [
    { value: 100, suffix: '+', label: 'screens designed and built' },
    { value: 14024, suffix: '', label: 'original word studies' },
    { value: 10, suffix: '', label: 'subscription products' },
  ],
  screens: [
    { src: '/unfold/store/iphone-01.webp', alt: 'Unfold reader, Matthew 1' },
    { src: '/unfold/store/iphone-03.webp', alt: 'The Theos word study' },
    { src: '/unfold/store/iphone-07.webp', alt: 'Psalms book breakdown' },
    { src: '/unfold/store/iphone-08.webp', alt: 'Unfold home dashboard' },
    { src: '/unfold/store/iphone-04.webp', alt: 'Commentary in the reader' },
    { src: '/unfold/store/iphone-05.webp', alt: 'Notes' },
  ],
  credit: 'Original app, logo and website by KC. Unfold is owned by Neil Broere.',
  /** Checked Dec 21, 2026: live on the App Store, v1.1.0, seller Neil Broere. */
  store: 'https://apps.apple.com/us/app/unfold-bible/id6771157680',
  storeLabel: 'Live on the App Store',
  href: '/work/unfold',
}

export const stats = [
  { value: 13, suffix: '', label: 'years in product and brand' },
  { value: 70, suffix: '+', label: 'Baserate features designed' },
  { value: 16, suffix: 'M+', label: 'Panda Rewards members' },
  { value: 14024, suffix: '', label: 'Unfold word studies' },
]

export const cta = {
  // Same copy as the live home CTA, so this pass changes layout, not claims.
  heading: 'Currently available for select engagements.',
  body: 'Senior product design, brand systems, and strategic consulting.',
  label: 'Get in touch',
  href: '/contact',
}
