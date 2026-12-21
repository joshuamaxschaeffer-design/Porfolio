/**
 * Real Unfold content for the home page phone screens. Nothing here is
 * invented; every string is copied from the shipped app's own data:
 *  - Scripture: NASB text bundled in the app (LegacyCo/unfold-bible-app,
 *    assets/bible/nasb.json, release branch ios-ota-1.1.0-lastmode-0921).
 *  - Neil's note: "An Unprecedented Lineage", Matthew 1:2, first paragraph,
 *    from LegacyCo/unfold-resources (resources/Matthew 1.2 a.md). Its hero photo
 *    is the one the app assigns this note (note-11, via the app's photo hash).
 *  - Word study: H7225 from client/assets/deepdive (words-core + profiles-H7),
 *    first sentence of the shipped quick summary.
 * Checked Dec 21, 2026.
 */

export const reader = {
  bookLabel: 'The book of',
  book: 'Matthew',
  chapter: 'Chapter 1',
  heading: 'The Genealogy of Jesus the Messiah',
  verses: [
    { n: 1, text: 'The record of the genealogy of Jesus the Messiah, the son of David, the son of Abraham:' },
    { n: 2, text: 'Abraham fathered Isaac, Isaac fathered Jacob, and Jacob fathered Judah and his brothers.' },
    { n: 3, text: 'Judah fathered Perez and Zerah by Tamar, Perez fathered Hezron, and Hezron fathered Ram.' },
    { n: 4, text: 'Ram fathered Amminadab, Amminadab fathered Nahshon, and Nahshon fathered Salmon.' },
    { n: 5, text: 'Salmon fathered Boaz by Rahab, Boaz fathered Obed by Ruth, and Obed fathered Jesse.' },
    { n: 6, text: 'Jesse fathered David the king. David fathered Solomon by her who had been the wife of Uriah.' },
    { n: 7, text: 'Solomon fathered Rehoboam, Rehoboam fathered Abijah, and Abijah fathered Asa.' },
  ],
  noteVerse: 2,
  header: '/unfold/app/matthew-header.webp',
}

export const neilNote = {
  label: 'Neil’s Note',
  title: 'An Unprecedented Lineage',
  ref: 'Matthew 1:2',
  body:
    'Genealogies may not be the most exciting passages of Scripture to read, but there is intention behind these family trees being in the Bible. Without a genealogy, a person had no way of proving their tribal membership or their right to an inheritance. Tragically, when the Romans destroyed the temple and razed Jerusalem in 70 AD, the records of family lineage were lost. This means Jesus is the only Jew who can actually prove His claims to the throne of David.',
  photo: '/unfold/app/note-photo.webp',
  avatar: '/unfold/app/neil.webp',
}

export const wordStudy = {
  lemma: 'רֵאשִׁית',
  translit: 'Re.shit',
  gloss: 'first: beginning',
  hook: 'Beginning: the first, and the best.',
  quick: { lead: 'Reshiyt', rest: ' means beginning, first, or best: the starting point, the firstfruits, the choice portion ', ref: 'Genesis 1:1' },
  deepHeading: 'Deep word study',
  deep: 'Hebrew keeps those senses in one word, so the same noun can mark where something starts in time and the finest part of a thing.',
  occurrences: [
    { label: 'Genesis 1:1', text: 'In the beginning God created the heavens and the earth.' },
    { label: 'Proverbs 1:7', text: 'The fear of the Lord is the beginning of knowledge; Fools despise wisdom and instruction.' },
    { label: 'Proverbs 3:9', text: 'Honor the Lord from your wealth, And from the first of all your produce;' },
    { label: 'Exodus 23:19', text: '“You shall bring the choice first fruits of your soil into the house of the Lord your God. “You are not to boil a young goat in the milk of its mother.' },
  ],
}

export const scriptureCredit = 'Scripture quotations from the NASB®, Copyright © 1960, 1971, 1977, 1995, 2020 by The Lockman Foundation. Used by permission. All rights reserved. lockman.org'
