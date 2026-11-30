/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the Kerala wedding invitation.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  Photos: any URL, or files in /public/photos as '/photos/name.jpg'.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

const temple = {
  name: 'Guruvayur Sree Krishna Temple',
  address: 'East Nada, Guruvayur, Thrissur, Kerala 680101',
  lat: 10.5946,
  lng: 76.0399,
};

export const wedding = {
  timeZone: 'Asia/Kolkata',
  hashtag: '#LakshmiArjunVivaham',
  bride: { first: 'Lakshmi', full: 'Lakshmi Menon' },
  groom: { first: 'Arjun', full: 'Arjun Nair' },
  initials: ['L', 'A'],
  malayalamTitle: 'ശുഭ വിവാഹം',
  malayalamInvite: 'നിങ്ങളുടെ സാന്നിധ്യം അനുഗ്രഹമായി കരുതുന്നു',
  tagline: 'Two families, one auspicious muhurtham, a lifetime of togetherness.',

  invocation: 'With the blessings of Sree Guruvayurappan',
  families: {
    bride: { names: 'Smt. Radhika & Sri. Gopinathan Menon', place: 'Thrissur', relation: 'daughter' },
    groom: { names: 'Smt. Sreedevi & Sri. Unnikrishnan Nair', place: 'Kochi', relation: 'son' },
  },

  hero: { photo: U('1764286954620-28029fbae9b6'), alt: 'Lakshmi and Arjun in traditional Kerala wedding attire' },

  story: [
    { year: '2017', title: 'The first page', text: 'Classmates at the College of Fine Arts, Thrissur. He painted temple murals; she wrote the stories beside them.', photo: U('1727430228383-aa1fb59db8bf') },
    { year: '2020', title: 'Monsoon letters', text: 'Two cities and a lockdown, held together by handwritten letters and Sunday video calls over filter coffee.', photo: U('1671852781674-c7dca34a1964') },
    { year: '2025', title: 'On one knee', text: 'At the backwaters of Kumarakom, at the hour the lamps are lit, Arjun asked and Lakshmi said yes.', photo: U('1727430269557-15707dcd1d83') },
    { year: '2027', title: 'Before Guruvayurappan', text: 'With the thali, the pudava and the blessings of both families, we begin our new chapter at Guruvayur.', photo: U('1682933766299-81bf6fc4f2cb') },
  ],

  gallery: [
    { src: U('1654156577076-e0350ba86cc1'), caption: 'The lamp of the house' },
    { src: U('1727430201245-fb796167e302'), caption: 'Laughter, always' },
    { src: U('1650873442237-3838533a50be'), caption: 'Heirloom gold' },
    { src: U('1704365159747-1f7b8913044f'), caption: 'God’s own backwaters' },
    { src: U('1641666017842-f94246ef2961'), caption: 'Temple elephants' },
    { src: U('1650873441618-7b754482bddd'), caption: 'Kasavu and zari' },
    { src: U('1727430334033-d2ffe559bdce'), caption: 'The drive home' },
    { src: U('1715285977693-17abd2c08f9e'), caption: 'Jasmine in her hair' },
  ],

  ceremonies: [
    {
      id: 'muhurtham', name: 'Muhurtham', malayalam: 'മുഹൂർത്തം',
      start: '2027-04-18T10:30:00+05:30', end: '2027-04-18T10:45:00+05:30',
      venue: { ...temple, area: 'Kalyana Mandapam, East Nada' },
      text: 'The thali kettu and pudava koda before the temple, at the auspicious hour.',
      photo: U('1582510003544-4d00b7f74220'), isMain: true,
    },
    {
      id: 'sadya', name: 'Wedding Sadya', malayalam: 'സദ്യ',
      start: '2027-04-18T11:30:00+05:30', end: '2027-04-18T14:30:00+05:30',
      venue: { name: 'Sree Krishna Auditorium', address: 'East Nada, Guruvayur, Kerala 680101', lat: 10.5952, lng: 76.0421, area: 'Main Hall' },
      text: 'A traditional feast on banana leaf, with three kinds of payasam.',
      photo: U('1654157085616-cd80ec5fca2f'),
    },
    {
      id: 'reception', name: 'Reception', malayalam: 'സ്വീകരണം',
      start: '2027-04-19T18:30:00+05:30', end: '2027-04-19T22:30:00+05:30',
      venue: { name: 'Kumarakom Lake Resort', address: 'Kumarakom North, Kottayam, Kerala 686563', lat: 9.6175, lng: 76.4301, area: 'The Lakeside Lawn' },
      text: 'An evening by the backwaters with music, lamps on the water and dinner.',
      photo: U('1704365159871-6bf63f00b9c8'),
    },
  ],

  sadya: ['Pappadam', 'Banana chips', 'Sharkara varatti', 'Inji puli', 'Pachadi', 'Kichadi', 'Thoran', 'Avial', 'Olan', 'Kootu curry', 'Erissery', 'Sambar', 'Parippu', 'Pulissery', 'Rasam', 'Ada pradhaman', 'Palada payasam', 'Parippu payasam'],

  venue: {
    ...temple,
    photo: U('1601219947754-8442bf60a7f4'),
    note: 'Traditional attire is requested inside the temple: mundu for men, saree or set-mundu for women. Footwear is left at the counter by the East Nada.',
  },

  finale: {
    photo: U('1715285977649-4a83c0820399'),
    message: 'Your presence and blessings are the greatest gift we could receive. We look forward to welcoming you to Guruvayur.',
  },
};

export const mainEvent = wedding.ceremonies.find((e) => e.isMain);
