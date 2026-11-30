/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the black & gold birthday.
 *  birthday: 'MM-DD'. dateLabel is what the hero shows.
 *  music: '/music/your-song.mp3' (in public/) or null for the built-in melody.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const birthday = {
  name: 'Arya',
  birthday: '01-21',
  dateLabel: '21 January',
  from: 'With love, your family & friends',
  music: null,

  intro: ['An Extraordinary Day.', 'An Extraordinary Person.'],
  hero: { photo: U('1622207691293-5cd80466dab3'), alt: 'Arya wearing a golden crown' },

  moments: [
    { src: U('1770135005669-0094609c733e'), caption: 'Raise a glass', note: 'To Arya' },
    { src: U('1513546493312-0066d7de3fd2'), caption: 'Sparklers at midnight', note: 'Last year' },
    { src: U('1699730185428-d11054059c7f'), caption: 'The whole gang', note: 'Every birthday' },
    { src: U('1553276706-5ecf65f08b21'), caption: 'Champagne & chocolate', note: 'Her favourites' },
    { src: U('1768768292806-4770dafc4cba'), caption: 'The guest of honour', note: 'Always' },
    { src: U('1511229577011-6b24bfc30871'), caption: 'Golden details', note: 'The table' },
    { src: U('1513151233558-d860c5398176'), caption: 'Confetti storms', note: 'The finale' },
  ],

  story: [
    { year: '1996', title: 'A star is born', text: 'Mumbai, 4:12 AM. The loudest, brightest baby on the ward — and things have only escalated since.', photo: U('1674278882093-3870ef98e826') },
    { year: '2014', title: 'Finding her voice', text: 'The debate captain, the stage lead, the friend everyone called at 2 AM.', photo: U('1526392195523-1f40e4e78117') },
    { year: '2020', title: 'Building something', text: 'She started her studio from a spare bedroom. Today it has a team of twelve and a waiting list.', photo: U('1617297873650-aef8f4e00b9b') },
    { year: 'Today', title: 'Simply extraordinary', text: 'Thirty years of kindness, courage and the best laugh in any room. Tonight, we celebrate her.', photo: U('1699730164892-d7c433524ff3') },
  ],

  message:
    'Arya — you walk into a room and it gets warmer. You remember everyone’s birthday, defend everyone’s dreams and somehow still find time to dance. On your birthday we want you to know: the world is lucky to have you, and so are we. Here is to a year as bold, brilliant and golden as you are.',

  surprise: {
    title: 'Your secret gift',
    message: 'Saturday, 8 PM. A private table at the rooftop where you said you would celebrate “one day”. One day is now.',
    photo: U('1530098403657-0d93d64d087d'),
  },

  finale: {
    line: 'THE WORLD IS BETTER WITH YOU IN IT.',
  },
};
