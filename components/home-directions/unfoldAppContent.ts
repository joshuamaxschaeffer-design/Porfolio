/**
 * Real Unfold content for the home page phone screens. Nothing here is
 * invented; every string is copied from the shipped app's own data:
 *  - Scripture: NASB text bundled in the app (LegacyCo/unfold-bible-app,
 *    assets/bible/nasb.json, release branch ios-ota-1.1.0-lastmode-0921).
 *  - Neil's note: "The Gift That Leaves No Room to Boast", Ephesians 2:8, its
 *    opening lines, from LegacyCo/unfold-resources (resources/Ephesians 2.8.md).
 *    Its hero photo is the one the app assigns this note (note-05, via the
 *    app's photo hash).
 *  - Word study: G5485 from client/assets/deepdive (words-core + profiles-G5):
 *    the shipped hook, first sentence of the quick summary, and a sentence of
 *    the deep study. Transliteration shown the way the app displays it.
 * Checked Dec 21, 2026.
 */

export const reader = {
  bookLabel: 'The book of',
  book: 'Ephesians',
  chapter: 'Chapter 2',
  heading: 'Made Alive in Christ',
  // Shown mid-chapter, as if the reader has scrolled to verse 4.
  verses: [
    { n: 4, text: 'But God, being rich in mercy, because of His great love with which He loved us,' },
    { n: 5, text: 'even when we were dead in our wrongdoings, made us alive together with Christ (by grace you have been saved),' },
    { n: 6, text: 'and raised us up with Him, and seated us with Him in the heavenly places in Christ Jesus,' },
    { n: 7, text: 'so that in the ages to come He might show the boundless riches of His grace in kindness toward us in Christ Jesus.' },
    { n: 8, text: 'For by grace you have been saved through faith; and this is not of yourselves, it is the gift of God;' },
    { n: 9, text: 'not a result of works, so that no one may boast.' },
    { n: 10, text: 'For we are His workmanship, created in Christ Jesus for good works, which God prepared beforehand so that we would walk in them.' },
  ],
  noteVerse: 8,
  header: '/unfold/app/ephesians-header.webp',
}

export const neilNote = {
  label: 'Neil’s Note',
  title: 'The Gift That Leaves No Room to Boast',
  ref: 'Ephesians 2:8',
  body: [
    '“By grace you have been saved through faith; and this is not of yourselves, it is the gift of God.”',
    'Every part of salvation arrives as gift.',
    'God supplies the mercy. God sends the Son. God bears the cost. God raises the dead. God gives the Spirit. Faith opens the hand and receives what grace has placed within reach.',
  ],
  photo: '/unfold/app/note-photo-eph.webp',
  avatar: '/unfold/app/neil.webp',
}

export const wordStudy = {
  lemma: 'χάρις',
  // The app capitalizes the transliteration and shows the respelling and count.
  translit: 'Charis',
  pronounce: "khar'-ece",
  freq: 155,
  gloss: 'grace',
  hook: 'Grace: favor given, never owed.',
  quick: { lead: 'Charis', rest: ' means grace: favor freely given, with no invoice attached ', ref: 'Ephesians 2:8-9' },
  deepHeading: 'Deep word study',
  deep: "Everyday Greek used it for a patron's favor and a gift's charm; the gospel expanded it into the engine of salvation.",
  occurrences: [
    { label: 'Ephesians 2:8', text: 'For by grace you have been saved through faith; and this is not of yourselves, it is the gift of God;' },
    { label: '2 Corinthians 12:9', text: 'And He has said to me, “My grace is sufficient for you, for power is perfected in weakness.” Most gladly, therefore, I will rather boast about my weaknesses, so that the power of Christ may dwell in me.' },
    { label: 'Luke 1:30', text: 'And the angel said to her, “Do not be afraid, Mary, for you have found favor with God.' },
    { label: 'Titus 2:11', text: 'For the grace of God has appeared, bringing salvation to all people,' },
  ],
}

export const scriptureCredit = 'Scripture quotations from the NASB®, Copyright © 1960, 1971, 1977, 1995, 2020 by The Lockman Foundation. Used by permission. All rights reserved. lockman.org'
