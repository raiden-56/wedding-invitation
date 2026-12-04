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
  '1604917621956-10dfa7cce2e7', '1533483595632-c5f0e57a1936', '1773243086631-962baefccd8a', '1608365151231-7dbed3034787',
  '1617331140180-e8262094733a', '1588410670460-cdab54625253', '1578461273189-0950898bd0f2', '1610901128906-f87956df174f',
  '1588250848406-98c566c28506', '1566004100631-35d015d6a491', '1503284116362-30c49f508156', '1508083460982-28b3207400d2',
];

export const party = {
  timeZone: 'Asia/Kolkata',
  melody: 'twinkle',
  music: null,

  baby: { name: 'Aarav', photo: U('1685458249619-b78fe5ee7abe') },
  hero: { photo: U('1768844871810-9ed6705f28da'), tagline: 'How we wonder what you’ll be — happy first birthday, little star!' },
  invitation: {
    hosts: 'Ananya & Vikram Iyer',
    text: 'Our little star has lit up our lives for a whole year. Please join us for an evening of cake, games and starry wishes as we celebrate his very first birthday.',
  },

  milestones: MONTHS.map((text, i) => ({ month: i + 1, text, photo: U(photos[i]) })),

  facts: [
    { emoji: '⭐', label: 'Nickname', value: 'Chotu Star' },
    { emoji: '🧸', label: 'Favourite toy', value: 'Mr. Bear (never leaves his side)' },
    { emoji: '🍌', label: 'Favourite food', value: 'Banana & ragi porridge' },
    { emoji: '🎶', label: 'Favourite song', value: 'Twinkle Twinkle, on repeat' },
    { emoji: '🗣️', label: 'First word', value: '“Amma” (Appa is still waiting)' },
    { emoji: '😴', label: 'Superpower', value: 'Napping anywhere, anytime' },
  ],

  gallery: [
    { src: U('1660476234296-9758ede11977'), caption: 'Stars and balloons' },
    { src: U('1634577012678-cba0f9101cd5'), caption: 'My blue balloon' },
    { src: U('1627779543640-7ccec5c7fa62'), caption: 'Oh boy!' },
    { src: U('1508930883516-7f594c5b68b9'), caption: 'Practice cake' },
    { src: U('1606761684249-01d88ca3c772'), caption: 'Blowing my first candle' },
    { src: U('1604824621328-5c03580f92bc'), caption: 'Birthday boy' },
    { src: U('1685458630412-3cdee13cd847'), caption: 'Cosy and cute' },
  ],

  party: {
    name: 'A Starry First Birthday',
    start: '2027-01-16T16:00:00+05:30',
    end: '2027-01-16T20:00:00+05:30',
    venue: { name: 'Taj West End', area: 'The Lawns', address: 'Race Course Road, Bengaluru, Karnataka 560001', lat: 12.9853, lng: 77.5848 },
    dress: 'Something blue, silver or sparkly',
    note: 'Cake cutting at 6:30 PM, followed by dinner. There will be a magician and a play area for the little ones!',
  },

  rsvp: { deadline: '5 January 2027', whatsapp: '919876543210', email: 'rsvp@example.com' },
  wish: 'Shine bright, little star!',

  finale: {
    photo: U('1564228511783-821f2f547f44'),
    eyebrow: 'One whole year of you',
    title: 'Thank You for Being Part of His Universe',
    message: 'We can’t wait to celebrate our little star with all the people who love him.',
  },
};
