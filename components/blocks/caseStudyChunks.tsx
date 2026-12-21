'use client'

import dynamic from 'next/dynamic'

/**
 * Each case study is a page's worth of code, so each gets its own download:
 * opening Samsung doesn't fetch Panda's or Wingstop's scripts, and neither does
 * the home page. They still render on the server, so the HTML arrives complete.
 *
 * This only splits when `dynamic()` is called from a client module, which is why
 * these live here and not in BlockRenderer. Baserate is NOT here on purpose: its
 * locked copy has to stay on the server (see BaserateCaseStudy), so only its
 * already-client parts are split, in baserate/baserateChunks.tsx.
 */
export const PandaCaseStudyBlock = dynamic(() =>
  import('./PandaCaseStudyBlock').then((m) => m.PandaCaseStudyBlock),
)
export const WingstopCaseStudyBlock = dynamic(() =>
  import('./WingstopCaseStudyBlock').then((m) => m.WingstopCaseStudyBlock),
)
export const SamsungCaseStudyBlock = dynamic(() =>
  import('./SamsungCaseStudyBlock').then((m) => m.SamsungCaseStudyBlock),
)
