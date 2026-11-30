/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the invitation.
 *  Every name, date, venue, story and photograph lives here.
 *
 *  Dates: ISO strings with the venue's UTC offset (+05:30 for India).
 *  Photos: any URL, or put files in /public/photos and use '/photos/your-file.jpg'.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const wedding = {
  timeZone: 'Asia/Kolkata',
  hashtag: '#AarohiWedsKabir',

  bride: { first: 'Aarohi', full: 'Aarohi Iyer' },
  groom: { first: 'Kabir', full: 'Kabir Menon' },
  monogram: ['A', 'K'],

  tagline: 'Two souls, one beautiful journey — beginning with your blessings.',

  families: {
    bride: {
      parents: 'Mrs. Lakshmi & Mr. Raghavan Iyer',
      relation: 'daughter',
      grandparents: 'Granddaughter of Smt. Kamala & Late Shri. Venkatesh Iyer',
    },
    groom: {
      parents: 'Mrs. Meera & Mr. Arvind Menon',
      relation: 'son',
      grandparents: 'Grandson of Smt. Saraswathi & Shri. Gopal Menon',
    },
  },

  invocation: '॥ Shree Ganeshaya Namah ॥',

  ceremony: {
    title: 'Wedding Ceremony',
    start: '2027-02-13T09:15:00+05:30',
    end: '2027-02-13T10:30:00+05:30',
    // Countdown target (usually the muhurtham)
    muhurthamLabel: 'Muhurtham',
    note: 'Followed by wedding lunch',
    venue: {
      name: 'ITC Grand Chola',
      hall: 'The Royal Ballroom',
      address: '63 Mount Road, Guindy, Chennai, Tamil Nadu 600032',
      lat: 13.0108,
      lng: 80.2206,
    },
    photo: U('1587271407850-8d438ca9fdf2'),
  },

  reception: {
    title: 'Wedding Reception',
    start: '2027-02-14T19:00:00+05:30',
    end: '2027-02-14T23:00:00+05:30',
    dressCode: 'Indo-Western formals',
    note: 'An evening of music, dinner and dancing',
    venue: {
      name: 'The Leela Palace Chennai',
      hall: 'The Lawns, by the sea',
      address: 'Adyar Seaface, MRC Nagar, Chennai, Tamil Nadu 600028',
      lat: 13.0185,
      lng: 80.2741,
    },
    photo: U('1772127822525-7eda37383b9f'),
  },

  hero: {
    photo: U('1722952934708-749c22eb2e58'),
    alt: 'Aarohi and Kabir in wedding attire under warm string lights',
  },

  story: [
    {
      title: 'The Beginning',
      when: 'Monsoon 2019 · Bengaluru',
      text:
        'A shared umbrella outside a bookshop on Church Street, a conversation about Tagore that refused to end, and two cups of filter coffee that went cold while we forgot to drink them.',
      photo: U('1774814328175-86c1ed4949e6'),
    },
    {
      title: 'Growing Together',
      when: '2020 – 2024 · Everywhere',
      text:
        'Long-distance calls across time zones, Sunday dosa rituals, two cities, one playlist. We learnt that love is less about grand gestures and more about showing up — every single day.',
      photo: U('1776085760267-e69edc53bc1f'),
    },
    {
      title: 'The Moment',
      when: 'December 2025 · Kovalam',
      text:
        'At sunrise by the sea, with our families hidden behind the coconut palms, Kabir knelt with his grandmother’s ring. Aarohi said yes before he could finish the question.',
      photo: U('1542042161784-26ab9e041e89'),
    },
    {
      title: 'The Celebration',
      when: 'February 2027 · Chennai',
      text:
        'And now, under a mandap of jasmine and marigold, we begin forever. Nothing would make it more complete than having you there, to bless us and celebrate with us.',
      photo: U('1587271636175-90d58cdad458'),
    },
  ],

  gallery: [
    { src: U('1610173827043-9db50e0d8ef9'), caption: 'Adorned in heirloom gold', note: 'The bride' },
    { src: U('1621801306185-8c0ccf9c8eb8'), caption: 'Hands that hold forever', note: 'Mehendi' },
    { src: U('1681717075175-19feb7a6f664'), caption: 'Garlands of turmeric light', note: 'Haldi' },
    { src: U('1722952934661-dde241aeb591'), caption: 'Quiet before the vows', note: 'Portraits' },
    { src: U('1505932794465-147d1f1b2c97'), caption: 'Stories written in henna', note: 'Mehendi' },
    { src: U('1617627143750-d86bc21e42bb'), caption: 'Among the old trees', note: 'Pre-wedding' },
    { src: U('1744804298431-57953e4eaba0'), caption: 'Petals, laughter, confetti', note: 'Celebration' },
    { src: U('1752824250595-eef08509c61b'), caption: 'Golden, giggling, ours', note: 'Haldi' },
    { src: U('1600685890506-593fdf55949b'), caption: 'A glance worth a lifetime', note: 'The bride' },
  ],

  finale: {
    photo: U('1630526720753-aa4e71acf67d'),
    message:
      'Your presence is the greatest gift we could ask for. Thank you for the love that brought us here — we cannot wait to celebrate with you.',
  },
};
