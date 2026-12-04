/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the first-birthday invitation.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  music: '/music/your-song.mp3' (in public/) or null for the built-in melody.
 *  rsvp.whatsapp: country code + number, digits only.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

const MONTHS = [
  'Hello, world! Milk, naps, repeat',
  'My very first smile',
  'Discovered my own hands',
  'Rolled over all by myself',
  'Giggles at peekaboo',
  'First taste of mashed banana',
  'Sitting up like a big kid',
  'Off I crawl!',
  'Waving bye-bye to everyone',
  'My first word: “Amma”',
  'Standing tall (holding on)',
  'First wobbly steps',
];

const photos = [
  '1785365801543-ddbc1149eba9',
  '1542385151-efd9000785a0',
  '1773243086577-5a98bc868a2f',
  '1580835619786-7f0747475dc7',
  '1508882747552-5bd783c3f581',
  '1503284116362-30c49f508156',
  '1610122748280-d0ae76b10750',
  '1630305130592-210da48f151e',
  '1588410670460-cdab54625253',
  '1764859878528-2b512ab9d4d9',
  '1604917621956-10dfa7cce2e7',
  '1533483595632-c5f0e57a1936'
];

export const party = {
  timeZone: 'Asia/Kolkata',
  melody: 'lullaby',
  music: null,

  baby: { name: 'Kiaan', photo: U('1537673156864-5d2c72de7824') },
  hero: { photo: U('1780329930345-19a7f25e5fc6'), tagline: 'Splish, splash — our little sailor has made it around the sun once!' },
  invitation: {
    hosts: 'Neha & Arjun Pillai',
    text: 'Ahoy! Dive in with us for an ocean adventure by the backwaters as our little sailor celebrates his very first birthday.',
  },

  milestones: MONTHS.map((text, i) => ({ month: i + 1, text, photo: U(photos[i]) })),

  facts: [
    { emoji: '🐳', label: 'Nickname', value: 'Little Whale' },
    { emoji: '🧸', label: 'Favourite toy', value: 'Rubber duck Captain Quack' },
    { emoji: '🍌', label: 'Favourite food', value: 'Appam & coconut milk' },
    { emoji: '🎶', label: 'Favourite song', value: 'Row, row, row your boat' },
    { emoji: '🗣️', label: 'First word', value: '“Amma” (Appa is still waiting)' },
    { emoji: '🛁', label: 'Superpower', value: 'Splashing everyone at bath time' },
  ],

  gallery: [
    { src: U('1660476234296-9758ede11977'), caption: 'Bubbles and balloons' },
    { src: U('1634577012678-cba0f9101cd5'), caption: 'Ocean-blue balloon' },
    { src: U('1564228511783-821f2f547f44'), caption: 'Cake splash' },
    { src: U('1606761684249-01d88ca3c772'), caption: 'Blow, little sailor' },
    { src: U('1627779543640-7ccec5c7fa62'), caption: 'Ahoy, boy!' },
    { src: U('1758312906927-8cfd0a298803'), caption: 'Captain at one' },
    { src: U('1630304565761-d6f8d5a0facd'), caption: 'After the bath' },
  ],

  party: {
    name: 'An Under the Sea Splash',
    start: '2027-04-03T17:00:00+05:30',
    end: '2027-04-03T20:30:00+05:30',
        venue: { name: 'Grand Hyatt Kochi Bolgatty', area: 'The Lagoon Lawn', address: 'Bolgatty Island, Mulavukadu, Kochi, Kerala 682504', lat: 9.9875, lng: 76.2667 },
    dress: 'Ocean blues & sea creatures',
    note: 'Sunset by the backwaters, a bubble machine and a treasure hunt for the kids. Cake at 6:30 PM.',
  },

  rsvp: { deadline: '20 March 2027', whatsapp: '919876543210', email: 'rsvp@example.com' },
  wish: 'Sail far, little captain!',

  finale: {
    photo: U('1508930883516-7f594c5b68b9'),
    eyebrow: 'One splashing year',
    title: 'Thanks for Sailing Along With Us',
    message: 'Come make waves with us as our little captain turns one.',
  },
};
