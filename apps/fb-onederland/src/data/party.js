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
  '1780329930345-19a7f25e5fc6',
  '1780329939164-cc0e146f833d',
  '1780329904651-1df56b304c0d',
  '1685458249588-9b9fe0f5b2e8',
  '1685458630412-3cdee13cd847',
  '1764859878528-2b512ab9d4d9',
  '1581841899040-8b5e38bae033',
  '1610122748280-d0ae76b10750',
  '1630305130592-210da48f151e',
  '1580835619786-7f0747475dc7',
  '1560707854-fb9a10eeaace',
  '1774641374227-866fa0f0adf7'
];

export const party = {
  timeZone: 'Asia/Kolkata',
  melody: 'birthday',
  music: null,

  baby: { name: 'Anaya', photo: U('1775113512546-45d138822aaf') },
  hero: { photo: U('1552788960-65fcafe071a5'), tagline: 'Up, up and away — our little cloud-hopper has had one magical year!' },
  invitation: {
    hosts: 'Shruti & Karan Mehta',
    text: 'Pack your imagination — we’re floating off to ONE-derland! Join us for rainbows, bubbles, sweet treats and a very first birthday cake.',
  },

  milestones: MONTHS.map((text, i) => ({ month: i + 1, text, photo: U(photos[i]) })),

  facts: [
    { emoji: '🌈', label: 'Nickname', value: 'Rainbow' },
    { emoji: '🧸', label: 'Favourite toy', value: 'Bunny Boo, her floppy rabbit' },
    { emoji: '🍌', label: 'Favourite food', value: 'Banana & ragi porridge' },
    { emoji: '🎶', label: 'Favourite song', value: 'Baby Shark (sorry, everyone)' },
    { emoji: '🗣️', label: 'First word', value: '“Amma” (Appa is still waiting)' },
    { emoji: '💖', label: 'Superpower', value: 'Melting hearts in one smile' },
  ],

  gallery: [
    { src: U('1615373282418-72e3146a17f5'), caption: 'Bunting and balloons' },
    { src: U('1602904708713-10b0e6778b0c'), caption: 'Pretty in pink' },
    { src: U('1765317270469-0cfa69847419'), caption: 'The sweet table' },
    { src: U('1768776181652-d640d88a75f0'), caption: 'Party ready' },
    { src: U('1595678399575-3b3cfe7c8864'), caption: 'First cake' },
    { src: U('1758311848892-3a487d80cf30'), caption: 'One year old today' },
    { src: U('1758312906874-9bfd04023722'), caption: 'Little milestones' },
  ],

  party: {
    name: 'A Party in ONE-derland',
    start: '2027-03-13T16:30:00+05:30',
    end: '2027-03-13T20:00:00+05:30',
        venue: { name: 'Soho House Mumbai', area: 'The Garden Room', address: 'Juhu Tara Road, Juhu, Mumbai, Maharashtra 400049', lat: 19.0989, lng: 72.8267 },
    dress: 'Pastels & rainbows',
    note: 'Bubble show at 5 PM, cake at 6:30 PM and a rainbow candy bar all evening.',
  },

  rsvp: { deadline: '1 March 2027', whatsapp: '919876543210', email: 'rsvp@example.com' },
  wish: 'Dream big, little rainbow!',

  finale: {
    photo: U('1595678399493-2bd6b0ed9989'),
    eyebrow: 'One magical year',
    title: 'Thank You for Sprinkling Love on Her',
    message: 'Come float with us to ONE-derland and celebrate our little rainbow.',
  },
};
