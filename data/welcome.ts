// The "Book a Visit" banner that opens the first time someone visits the site:
// a pop-up on computers and tablets, a slim bar along the bottom on phones.
// To turn it off, set `enabled` to false and redeploy.
export const WELCOME_BANNER = {
  enabled: true,
  title: 'Book a Visit',
  message: "Choose the day and time that suit you. We'll confirm on WhatsApp before you come.",
  bookLabel: 'Book a Visit',
  dismissLabel: 'Not now',
  image: '/images/welcome-headlight.webp',
  // The slim bar on phones.
  barMessage: 'Choose your day and time online',
  barImage: '/images/welcome-headlight-small.webp',
  // Each browser sees the banner once. Change this value (for example to
  // "2027-02") to show it to everyone one more time.
  version: '1',
}
