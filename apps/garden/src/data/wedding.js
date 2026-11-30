/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the garden invitation.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  Photos: any URL, or files in /public/photos as '/photos/name.jpg'.
 *  RSVP: set your WhatsApp number (country code + number) and email.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

const venue = {
  name: 'Samode Bagh',
  address: 'Samode, Jaipur District, Rajasthan 303806',
  lat: 27.1962,
  lng: 75.8251,
};

export const wedding = {
  timeZone: 'Asia/Kolkata',
  hashtag: '#AnanyaRohanInBloom',
  bride: { first: 'Ananya', full: 'Ananya Mehra' },
  groom: { first: 'Rohan', full: 'Rohan Kapoor' },
  initials: ['A', 'R'],
  tagline: 'Two hearts, one garden, a lifetime of seasons.',

  families: {
    bride: { label: 'Daughter of', names: 'Smt. Ritu & Shri Ajay Mehra' },
    groom: { label: 'Son of', names: 'Smt. Neelam & Shri Sanjay Kapoor' },
  },
  invitationText:
    'With the blessings of our grandparents and the joy of our families, we invite you to celebrate the wedding of',

  hero: { photo: U('1769500811478-f7d0f896d1a2'), alt: 'The bride twirling among the trees' },

  story: [
    { year: '2019', title: 'First bloom', text: 'A friend’s rooftop garden party in Delhi, a borrowed shawl on a cold night, and a conversation that lasted until the lamps went out.', photo: U('1715285977818-7bf580da7eeb') },
    { year: '2021', title: 'Taking root', text: 'Weekend plant markets, too many succulents, and slowly learning that home is a person, not a place.', photo: U('1715285978388-312252ee23de') },
    { year: '2025', title: 'The question', text: 'Hidden inside a bouquet of peonies, a ring — and a garden full of family pretending not to watch.', photo: U('1515934751635-c81c6bc9a2d8') },
    { year: '2027', title: 'In full bloom', text: 'Among the fountains and rose bowers of Samode Bagh, we begin our forever. Come grow with us.', photo: U('1727081203667-4792c134061a') },
  ],

  gallery: [
    { src: U('1781438150201-50aae7557825'), caption: 'Under the rose arches' },
    { src: U('1715285977693-17abd2c08f9e'), caption: 'Petals and promises' },
    { src: U('1706741921974-967b3590743c'), caption: 'The bridal bouquet' },
    { src: U('1670529776180-60e4132ab90c'), caption: 'The aisle in bloom' },
    { src: U('1686865604150-43f95d61416c'), caption: 'Henna and bangles' },
    { src: U('1589243853654-393fcf7c870b'), caption: 'Peonies for luck' },
    { src: U('1769812344204-63c9bd484f11'), caption: 'White blossoms' },
    { src: U('1678473289849-34a3d765dd13'), caption: 'Something sweet' },
  ],

  events: [
    {
      id: 'mehendi', name: 'Mehendi & Sangeet', start: '2027-02-19T16:00:00+05:30', end: '2027-02-19T22:00:00+05:30',
      venue: { ...venue, area: 'The Rose Garden' }, dress: 'Garden greens & pinks', swatches: ['#8FA58A', '#E9C4BE', '#F2D7A6'],
      text: 'Henna, folk songs, a dance floor under the trees and chai by the fountains.', photo: U('1505932794465-147d1f1b2c97'),
    },
    {
      id: 'haldi', name: 'Haldi', start: '2027-02-20T10:00:00+05:30', end: '2027-02-20T12:30:00+05:30',
      venue: { ...venue, area: 'The Marigold Courtyard' }, dress: 'Sunshine yellow', swatches: ['#F2C94C', '#F7E3A1', '#FFFFFF'],
      text: 'A golden morning of turmeric, marigolds and laughter.', photo: U('1681717075175-19feb7a6f664'),
    },
    {
      id: 'pheras', name: 'Pheras', start: '2027-02-20T17:30:00+05:30', end: '2027-02-20T22:30:00+05:30',
      venue: { ...venue, area: 'The Mughal Garden' }, dress: 'Pastels & ivory', swatches: ['#F7F3EC', '#C9D5C0', '#E9C4BE'],
      text: 'Seven vows at golden hour beneath a mandap of roses, followed by dinner under the stars.', photo: U('1727430256509-0f897d6f4765'), isMain: true,
    },
  ],

  venue: {
    ...venue,
    photo: U('1523438885200-e635ba2c371e'),
    description: 'An eighteenth-century Mughal garden of fountains, pavilions and rose bowers, forty minutes from Jaipur.',
    travel: 'Shuttles leave Jaipur (Hotel Rambagh Palace) every hour from 2 PM on both days.',
  },

  rsvp: {
    deadline: '15 January 2027',
    whatsapp: '919876543210',
    email: 'rsvp@example.com',
  },

  finale: {
    photo: U('1715285977649-4a83c0820399'),
    message: 'Thank you for every bit of love you have planted in our lives. We cannot wait to see you in the garden.',
  },
};

export const mainEvent = wedding.events.find((e) => e.isMain);
