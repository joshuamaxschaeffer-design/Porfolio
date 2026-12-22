/**
 * Unfold case study copy. Every fact on the page comes from one of:
 *  - the shipped app (LegacyCo/unfold-bible-app, release branch
 *    ios-ota-1.1.0-lastmode-0921): Deep Dive data, book guides, NASB, art;
 *  - Neil's published notes (LegacyCo/unfold-resources, Dec 7, 2026);
 *  - Joshua's own project notes (launch day, review timeline, roles);
 *  - the App Store listing (checked Dec 21, 2026).
 * Counted Dec 22, 2026. No em dashes in page copy (Joshua's rule). Credit KC
 * for the original app, the logo and the website, and Neil as the owner and
 * the voice; never claim those for Joshua.
 */

export const STORE_URL = 'https://apps.apple.com/us/app/unfold-bible/id6771157680'

export const overview = {
  dateRange: 'April to August 2026',
  lead: 'A Bible reading app for Neil Broere, redesigned, built and shipped by one designer. I designed every screen, wrote the code behind them, built the system that wrote its study library, and took it through the App Store launch.',
  role: 'Product Designer + Developer',
  scope: ['Product Strategy', 'UX', 'UI', 'Content System', 'Front + Back End', 'App Store Launch'],
}

export const challenge = {
  heading: 'The Challenge',
  intro:
    'Unfold already existed: KC had built its first version for Neil. The work was to redesign and rebuild the whole app, and to add a study layer written in Neil’s voice, with one designer doing all of it.',
  problems: [
    {
      icon: 'redesign',
      title: 'Redesign a live app',
      body: 'Every screen of the first version was redrawn, and the app was rebuilt underneath them, front end and back end.',
    },
    {
      icon: 'library',
      title: 'Write a whole study library',
      body: 'A study for 14,024 Hebrew and Greek words, each in Neil’s voice, each tied to the verses where the word appears.',
    },
    {
      icon: 'ship',
      title: 'One person, pixel to store',
      body: 'Design, front end, back end, content and the App Store submission, carried by one designer working with AI agents.',
    },
  ],
}

export const reading = {
  eyebrow: 'The reader',
  heading: 'Study without leaving the page',
  intro:
    'Reading is one continuous scroll. Tap a verse and Neil’s note rises over the text, with a photo, his words and the verse. Close it and you are back where you were.',
  steps: [
    { n: '01', title: 'Read', body: 'One chapter, one scroll, set in the app’s own type.' },
    { n: '02', title: 'Tap a verse', body: 'A verse with a note lights up under your finger.' },
    { n: '03', title: 'Neil’s note', body: 'His note slides up as a sheet. Swipe it away to keep reading.' },
  ],
  stat: { value: 1296, label: 'notes from Neil, plus 213 videos, tied to the verses they explain' },
}

export const deepDive = {
  eyebrow: 'Deep Dive',
  heading: 'A word study for 14,024 words',
  intro:
    'Tap any word to see the Hebrew or Greek behind it. Each study opens with a one line hook, then a short summary, every place the word appears, and a deeper read in Neil’s voice.',
  stats: [
    { value: 14024, label: 'word studies' },
    { value: 8576, label: 'Hebrew words' },
    { value: 5448, label: 'Greek words' },
    { value: 19570, label: 'lexicon entries behind them' },
  ],
  pipeline: [
    { title: 'Lexicon', body: '19,570 Hebrew and Greek entries' },
    { title: 'Writing queue', body: 'Parallel agent sessions, one voice' },
    { title: 'Editorial rounds', body: 'Checked, rewritten, checked again' },
    { title: 'In the app', body: '14,024 studies on every phone' },
  ],
}

export const books = {
  eyebrow: 'Book guides',
  heading: 'Every book opens with a map',
  intro:
    'Pull down on any chapter and the book’s guide appears behind it: a summary, where Jesus is in the book, the key verse, the outline, the author and the setting. All 66 books have one, each with its own photograph.',
}

export const shipped = {
  eyebrow: 'How it shipped',
  heading: 'From decision to a real phone in minutes',
  intro:
    'Most portfolio work stops at the handoff. This shipped. I designed in working code, put each build on a real phone over the air, and took it through Apple’s review myself.',
  steps: [
    { n: '01', title: 'Discovery', body: 'A written brief before any pixels.' },
    { n: '02', title: 'Working prototype', body: 'Decisions made on screens that run.' },
    { n: '03', title: 'Build on a branch', body: 'Front end and back end, same day.' },
    { n: '04', title: 'On a real phone', body: 'Each build over the air in minutes.' },
    { n: '05', title: 'TestFlight, then the store', body: 'Nine feedback rounds with Neil.' },
  ],
  timeline: [
    { date: 'Apr 2026', event: 'Redesign begins on top of the original app.' },
    { date: 'Aug 4', event: 'The first App Store review comes back rejected. I found the cause and resubmitted a fixed build the same day.' },
    { date: 'Aug 11', event: 'Approved and released on the App Store.' },
    { date: 'Sep 7', event: 'Version 1.1.0 ships, and updates keep coming over the air.' },
  ],
}

export const outcomes = {
  heading: 'Outcomes',
  intro:
    'Unfold is live on the App Store and rated 5.0 by its readers. The study library, the book guides and Neil’s notes all ship inside it.',
  stats: [
    { value: 5, decimals: 1, suffix: '★', label: 'App Store rating', note: 'From 51 ratings, as of Dec 22, 2026.' },
    { value: 14024, label: 'Word studies', note: 'Hebrew and Greek, written for the app.' },
    { value: 1509, label: 'Notes and videos', note: 'From Neil, tied to the verses they explain.' },
    { value: 66, label: 'Book guides', note: 'One for every book of the Bible.' },
  ],
  credits: [
    { who: 'Joshua Schaeffer', did: 'Redesigned and rebuilt the app: UX, UI, front end, back end, the study library system and the App Store launch.' },
    { who: 'KC', did: 'Built the original app, the logo and the Unfold website.' },
    { who: 'Neil Broere', did: 'Owns Unfold. The vision, the notes and the voice are his.' },
  ],
}
