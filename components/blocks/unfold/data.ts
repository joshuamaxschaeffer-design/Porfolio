/**
 * Unfold case study copy. Every fact on the page comes from one of:
 *  - the shipped app (LegacyCo/unfold-bible-app, release branch
 *    ios-ota-1.1.0-lastmode-0921): Deep Dive data, book guides, NASB, art;
 *  - Neil's published notes (LegacyCo/unfold-resources, Dec 7, 2026);
 *  - Joshua's own project notes (launch day, review timeline, roles);
 *  - the App Store listing (checked Dec 21, 2026).
 * Counted Dec 22, 2026. No em dashes in page copy (Joshua's rule). Neil is
 * the owner and the voice; never claim the logo or the website for Joshua.
 * Reader reviews are copied word for word from the App Store (Dec 22, 2026).
 */

export const STORE_URL = 'https://apps.apple.com/us/app/unfold-bible/id6771157680'

export const overview = {
  dateRange: 'April to August 2026',
  lead: 'A Bible reading app for Neil Broere. I designed every screen, made the product decisions and directed Claude through the build, designed the system that wrote its study library, and took it through the App Store launch.',
  role: 'Product Designer',
  credit: 'Designed and directed by Joshua, built with Claude.',
  scope: ['Product Strategy', 'UX', 'UI', 'Content System', 'Directing the Build', 'App Store Launch'],
}

export const readers = {
  eyebrow: 'Who it’s for',
  heading: 'Built for Neil’s readers',
  intro:
    'Neil Broere is a pastor, and the people who open Unfold come to read the Bible with him. The app puts his teaching inside the chapter they are reading, so they understand it, keep coming back, and write down what they learn.',
  values: [
    {
      icon: 'understand',
      title: 'Understand what you read',
      body: 'Context and commentary in plain English, one tap from the verse. A hard chapter stops being a wall of text.',
    },
    {
      icon: 'neil',
      title: 'Read with Neil',
      body: 'Neil teaches through Scripture on video, inside the app, chapter by chapter. His welcome to new readers: “I’ll be reading it with you the whole way.”',
    },
    {
      icon: 'rhythm',
      title: 'Stay in it',
      body: 'Readers choose the days they read and get a reminder on those days. The plan has no dates, so there is nothing to fall behind on.',
    },
    {
      icon: 'journal',
      title: 'Keep what you learn',
      body: 'A journal sits inside the reader. Tap a verse, write a note, and it stays with that verse.',
    },
  ],
  reviews: [
    {
      quote: 'Each time I open the app to do some reading, I can’t help but notice that the app definitely “feels” cozier and warmer somehow than when I open the regular Bible app. It feels personal.',
      who: 'JadeMolina',
      date: 'Aug 19',
    },
    {
      quote: 'After many months of trying to find the right app that helps me study AND retain AND understand God’s word, Unfold is the best app that i have found, and i plan on sticking with it for a very long time.',
      who: 'poppyflowah',
      date: 'Aug 14',
    },
    {
      quote: 'I have been using this app exclusively for my Bible study needs and it has exceeded my expectations.',
      who: 'Jen B (Painted Sky Farm)',
      date: 'Oct 16',
    },
  ],
}

export const notes = {
  eyebrow: 'Your notes',
  heading: 'A note is two taps away',
  intro:
    'Readers write their own notes without leaving the chapter. Tap a verse, tap Journal, and start typing. The verse is already quoted at the top, the note saves as you type, and the verse keeps a line under it so you can find the note again.',
  steps: [
    { n: '01', title: 'Tap a verse', body: 'The verse lights up and a tray rises with highlights and actions.' },
    { n: '02', title: 'Tap Journal', body: 'A note opens with the verse already quoted and the keyboard up.' },
    { n: '03', title: 'Write', body: 'It saves as you type. Tap the check when you are done.' },
    { n: '04', title: 'Find it again', body: 'The verse is underlined, and every note lives in the Journal tab.' },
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
    'Pull down at the top of any chapter and the page slides away to show the book’s guide underneath: a summary, where Jesus is in the book, the key verse, the outline, the author and the setting. Tapping the book’s title does the same. All 66 books have one, each with its own photograph.',
}

export const shipped = {
  eyebrow: 'How it shipped',
  heading: 'From decision to a real phone in minutes',
  intro:
    'Most portfolio work stops at the handoff. This shipped. I made each decision on screens that ran, had Claude build it, put every build on a real phone over the air, and took it through Apple’s review myself.',
  steps: [
    { n: '01', title: 'Discovery', body: 'A written brief before any pixels.' },
    { n: '02', title: 'Working prototype', body: 'Decisions made on screens that run.' },
    { n: '03', title: 'Built with Claude', body: 'I set the direction and review the work. Claude writes the code, same day.' },
    { n: '04', title: 'On a real phone', body: 'Each build over the air in minutes.' },
    { n: '05', title: 'TestFlight, then the store', body: 'Nine feedback rounds with Neil.' },
  ],
  timeline: [
    { date: 'Apr 2026', event: 'Design work begins.' },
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
    { who: 'Joshua Schaeffer', did: 'Designed the product and directed the build: the product decisions, UX, UI, the study library system and the App Store launch.' },
    { who: 'Claude', did: 'Built the app under Joshua’s direction, and wrote the study library through the system he designed.' },
    { who: 'Neil Broere', did: 'Owns Unfold. The vision, the notes and the voice are his.' },
  ],
}
