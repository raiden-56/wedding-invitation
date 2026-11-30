/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise "The Wedding Issue".
 *  All copy, dates, venues and photographs live here.
 *
 *  Dates: ISO strings with the venue's UTC offset (+05:30 for India).
 *  Photos: any URL, or files in /public/photos referenced as '/photos/name.jpg'.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const wedding = {
  timeZone: 'Asia/Kolkata',
  issue: 'Vol. I — The Wedding Issue',
  location: 'Goa, India',
  hashtag: '#IshaAndArjun',

  bride: { first: 'Isha', full: 'Isha Kapoor' },
  groom: { first: 'Arjun', full: 'Arjun Desai' },
  initials: ['I', 'A'],

  tagline: 'A quiet promise, a lifetime of seasons.',

  parents: {
    bride: { label: 'Parents of the bride', names: 'Anjali & Rohan Kapoor' },
    groom: { label: 'Parents of the groom', names: 'Kavita & Sameer Desai' },
  },

  invitationText:
    'Together with their families, request the pleasure of your company as they are joined in marriage.',

  hero: {
    photo: U('1767790693955-bb886f16dce9'),
    alt: 'Isha and Arjun walking down a stone staircase',
  },

  ceremony: {
    title: 'The Ceremony',
    start: '2027-04-24T17:00:00+05:30',
    end: '2027-04-24T19:30:00+05:30',
    dress: 'Pastels & ivory — garden formal',
    note: 'Sunset vows on the lawns, followed by cocktails by the sea.',
    venue: {
      name: 'Taj Exotica Resort & Spa',
      area: 'The Sea Lawns',
      address: 'Calwaddo, Benaulim, Salcete, Goa 403716',
      lat: 15.2421,
      lng: 73.9285,
    },
  },

  reception: {
    title: 'The Reception',
    start: '2027-04-25T19:30:00+05:30',
    end: '2027-04-25T23:59:00+05:30',
    dress: 'Black tie, optional',
    note: 'Dinner, speeches and dancing until late.',
    venue: {
      name: 'W Goa',
      area: 'The Cliff Lawn',
      address: 'Vagator Beach, Bardez, Goa 403509',
      lat: 15.6047,
      lng: 73.7336,
    },
    photo: U('1736155983520-a0f7d5949d39'),
  },

  story: [
    {
      numeral: 'I',
      when: 'Spring 2018 — Mumbai',
      title: 'A borrowed pen',
      text:
        'An architecture lecture, a dying pen, and a stranger in the next seat who handed over his own without a word. She kept it. He noticed.',
      photo: U('1779475559689-a19f9c339352'),
    },
    {
      numeral: 'II',
      when: '2019 – 2023 — Elsewhere',
      title: 'Small, ordinary days',
      text:
        'Sunday markets, unfinished crosswords, too many plants on one balcony. A love built quietly, in the space between big moments.',
      photo: U('1615966650071-855b15f29ad1'),
    },
    {
      numeral: 'III',
      when: 'Winter 2025 — Coorg',
      title: 'The question',
      text:
        'On a misty forest path, he stopped walking and took out the same pen — engraved this time — and a ring. She said yes before he could kneel.',
      photo: U('1735052712464-9d24b69be5f5'),
    },
    {
      numeral: 'IV',
      when: 'April 2027 — Goa',
      title: 'Beginning, again',
      text:
        'By the sea where we spent our first holiday, we will make it official. Everything we are, we owe in part to you. Come and celebrate with us.',
      photo: U('1775566417313-e57b7c47716c'),
    },
  ],

  moments: [
    { src: U('1772127822562-a898d9f5733c'), caption: 'The aisle, before everyone arrived' },
    { src: U('1744804298431-57953e4eaba0'), caption: 'Petals in the air' },
    { src: U('1757503035000-e1cb3a1b9ffe'), caption: 'Marigold, for luck' },
    { src: U('1621801306185-8c0ccf9c8eb8'), caption: 'Hands, held' },
    { src: U('1752824250595-eef08509c61b'), caption: 'Haldi, unfiltered' },
    { src: U('1722952934661-dde241aeb591'), caption: 'Portrait, golden hour' },
    { src: U('1505932794465-147d1f1b2c97'), caption: 'Mehendi among friends' },
    { src: U('1617627143750-d86bc21e42bb'), caption: 'Under the old banyan' },
    { src: U('1774814328175-86c1ed4949e6'), caption: 'Laughing at nothing' },
  ],

  closing: {
    photo: U('1591969851586-adbbd4accf81'),
    message:
      'Thank you for the years of love, advice and patience that brought us to this day. Our story has always been better with you in it — we cannot wait to celebrate together.',
  },
};
