/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the royal invitation.
 *  Names, families, events, venues and photographs all live here.
 *
 *  Dates: ISO strings with the venue's UTC offset (+05:30 for India).
 *  Photos: any URL, or files in /public/photos referenced as '/photos/name.jpg'.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

const palace = {
  name: 'The Oberoi Udaivilas',
  address: 'Haridasji Ki Magri, Mulla Talai, Udaipur, Rajasthan 313001',
  lat: 24.5776,
  lng: 73.6727,
};

export const wedding = {
  timeZone: 'Asia/Kolkata',
  hashtag: '#MeeraKiRajveerSeShaadi',
  city: 'Udaipur, Rajasthan',

  bride: { first: 'Meera', full: 'Meera Rathore' },
  groom: { first: 'Rajveer', full: 'Rajveer Singh Shekhawat' },
  monogram: ['M', 'R'],

  tagline: 'Two royal houses. One eternal union.',

  invocation: '॥ श्री गणेशाय नमः ॥',
  invocationLine: 'Vakratunda Mahakaya, Suryakoti Samaprabha',

  families: {
    bride: {
      house: 'The Rathore Family',
      elders: 'Rani Sa Padmini Kanwar & Thakur Sa Jaswant Singh Rathore',
      parents: 'Smt. Gayatri Rathore & Shri Vikram Singh Rathore',
      relation: 'daughter',
      city: 'Jodhpur',
    },
    groom: {
      house: 'The Shekhawat Family',
      elders: 'Rani Sa Bhanwar Kanwar & Thakur Sa Mahendra Singh Shekhawat',
      parents: 'Smt. Nandini Shekhawat & Shri Devendra Singh Shekhawat',
      relation: 'son',
      city: 'Jaipur',
    },
  },

  hero: {
    photo: U('1756190564669-215843660e93'),
    alt: 'The bride and groom hand in hand beneath a palace archway',
  },

  journey: [
    {
      title: 'When Our Story Began',
      year: '2018',
      place: 'Jaipur Literature Festival',
      text:
        'Two strangers reaching for the last copy of the same book. He let her have it; she insisted they share it. The book is still on our shelf — with both our names inside the cover.',
      photo: U('1769776820288-6323be041a1f'),
    },
    {
      title: 'Memories That Brought Us Closer',
      year: '2019 – 2025',
      place: 'Jodhpur · London · Jaipur',
      text:
        'Monsoon drives to Kumbhalgarh, Diwali at each other’s homes, late-night chai across continents. Every season taught us a little more about patience, laughter and coming home to each other.',
      photo: U('1665960213508-48f07086d49c'),
    },
    {
      title: 'The Proposal',
      year: 'October 2025',
      place: 'Mehrangarh Fort at dusk',
      text:
        'As the fort walls turned gold, Rajveer asked — in front of the city that raised her — whether she would build a life with him. The answer echoed off the ramparts.',
      photo: U('1597157639073-69284dc0fdaf'),
    },
    {
      title: 'Our Forever Begins',
      year: 'March 2027',
      place: 'Udaipur',
      text:
        'By the still waters of Lake Pichola, before the sacred fire and all whom we love, we take our seven vows. Come, be part of the beginning of our forever.',
      photo: U('1722953544597-57a8ba8eed44'),
    },
  ],

  gallery: [
    { src: U('1654764746225-e63f5e90facd'), caption: 'The Bride', note: 'In her grandmother’s jewels' },
    { src: U('1769500810743-5e5dd4fd5848'), caption: 'Raja & Rani', note: 'Udaipur portraits' },
    { src: U('1695956353120-54ce5e91632b'), caption: 'The City of Lakes', note: 'Lake Pichola at golden hour' },
    { src: U('1759906766080-82b785c61f51'), caption: 'The Groom', note: 'A safa of saffron and gold' },
    { src: U('1744805624954-a6686543c3ff'), caption: 'The Mandap', note: 'Awaiting the sacred fire' },
    { src: U('1587012521796-6359d3678f2a'), caption: 'Sisters of the Bride', note: 'Sangeet night' },
    { src: U('1775566417313-e57b7c47716c'), caption: 'Newly Wed', note: 'The first walk together' },
    { src: U('1745573673416-66e829644ae9'), caption: 'A Royal Welcome', note: 'The durbar hall' },
  ],

  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      native: 'हल्दी',
      start: '2027-03-04T10:30:00+05:30',
      end: '2027-03-04T13:30:00+05:30',
      venue: { ...palace, hall: 'The Courtyard of Fountains' },
      dress: 'Shades of yellow & marigold',
      text: 'A sun-drenched morning of turmeric, laughter and folk songs as the families bless the couple.',
      photo: U('1681717166573-f71589207785'),
    },
    {
      id: 'mehendi',
      name: 'Mehendi',
      native: 'मेहंदी',
      start: '2027-03-04T17:00:00+05:30',
      end: '2027-03-04T22:00:00+05:30',
      venue: { ...palace, hall: 'The Garden Pavilion' },
      dress: 'Greens, pinks & festive ethnic',
      text: 'Henna, ghoomar and twinkling lanterns. The bride’s hands tell the story of a lifetime.',
      photo: U('1730003873829-09b4b16444c1'),
    },
    {
      id: 'wedding',
      name: 'The Wedding',
      native: 'विवाह',
      start: '2027-03-05T18:30:00+05:30',
      end: '2027-03-05T23:30:00+05:30',
      venue: { ...palace, hall: 'The Lakeside Lawns' },
      dress: 'Royal Indian · sherwanis & lehengas',
      text: 'The baraat arrives at dusk; under the stars by the lake, the couple take their seven sacred pheras.',
      photo: U('1727430256509-0f897d6f4765'),
      isMain: true,
    },
    {
      id: 'reception',
      name: 'Reception',
      native: 'स्वागत समारोह',
      start: '2027-03-06T20:00:00+05:30',
      end: '2027-03-07T00:30:00+05:30',
      venue: {
        name: 'Zenana Mahal, City Palace',
        hall: 'The Royal Courtyard',
        address: 'City Palace Complex, Old City, Udaipur, Rajasthan 313001',
        lat: 24.5764,
        lng: 73.6835,
      },
      dress: 'Black tie · Indo-Western',
      text: 'A grand royal soirée in the palace courtyard — dinner, music and dancing beneath a thousand diyas.',
      photo: U('1736155983520-a0f7d5949d39'),
    },
  ],

  venue: {
    ...palace,
    photo: U('1589901164570-f9de6556e1c1'),
    description:
      'Set on the banks of Lake Pichola, facing the City Palace, the Udaivilas is a palace of domes, courtyards and reflecting pools — the home of our celebrations.',
    stay: 'Rooms are held for our guests at the Udaivilas and Leela Palace. Please contact the family to reserve.',
  },

  finale: {
    photo: U('1599462616558-2b75fd26a283'),
    quote: 'Saat pheron ka yeh bandhan, saat janmon ka saath.',
    translation: 'Seven sacred rounds — a bond for seven lifetimes.',
  },
};

export const mainEvent = wedding.events.find((e) => e.isMain);
