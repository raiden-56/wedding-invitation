/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the celestial invitation.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  Photos: any URL, or files in /public/photos as '/photos/name.jpg'.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

const venue = {
  name: 'Taj Rishikesh Resort & Spa',
  address: 'Singthali, Tehri Garhwal, Uttarakhand 249304',
  lat: 30.0937,
  lng: 78.4737,
};

export const wedding = {
  timeZone: 'Asia/Kolkata',
  hashtag: '#TaraWedsVivaan',
  bride: { first: 'Tara', full: 'Tara Malhotra' },
  groom: { first: 'Vivaan', full: 'Vivaan Sethi' },
  initials: ['T', 'V'],
  tagline: 'Written in the stars, sealed under the moon.',

  families: {
    bride: 'Mrs. Shalini & Mr. Karan Malhotra',
    groom: 'Mrs. Aparna & Mr. Deepak Sethi',
  },
  invitationText:
    'On a night when the Ganga runs silver under the moon, our families request the honour of your presence at the wedding of',

  hero: { photo: U('1722952934661-dde241aeb591'), alt: 'Tara and Vivaan under a canopy of lights' },

  story: [
    { star: 'Polaris', when: 'August 2018 · Ladakh', title: 'The guiding star', text: 'Two strangers on the same stargazing trip, one shared telescope and a sky so full it felt like the beginning of something.', photo: U('1637700941836-1d37c56e5615') },
    { star: 'Vega', when: '2019 – 2024', title: 'Orbiting each other', text: 'Different cities, the same moon. Every night ended with a photo of the sky sent across the miles.', photo: U('1549997966-5dd46b8e2b06') },
    { star: 'Sirius', when: 'Diwali 2025', title: 'The brightest night', text: 'Under a sky of fireworks and sparklers, he asked. She said yes before the last rocket faded.', photo: U('1768777272462-20dc1e62bb9b') },
    { star: 'Andromeda', when: 'March 2027', title: 'Our own galaxy', text: 'Now, beside the Ganga and beneath the Himalayan stars, we begin a universe of our own.', photo: U('1769230383260-69026dbb3abf') },
  ],

  gallery: [
    { src: U('1768777274270-5598fb227aa7'), caption: 'Dancing in sparklight' },
    { src: U('1513625047154-f390b1b0df20'), caption: 'A thousand tiny stars' },
    { src: U('1768777273847-e5d8531b7fc5'), caption: 'Surrounded by love' },
    { src: U('1529512731903-186378156bad'), caption: 'Make a wish' },
    { src: U('1648154164366-d067faecdc51'), caption: 'The first dance' },
    { src: U('1574482211311-45a2169db57c'), caption: 'Lanterns in the trees' },
    { src: U('1722952934708-749c22eb2e58'), caption: 'Golden hour, after dark' },
    { src: U('1608991969807-3833f043d0ca'), caption: 'Where the night glows' },
  ],

  events: [
    { id: 'sangeet', name: 'Sangeet Under the Stars', phase: 'crescent', start: '2027-03-11T19:00:00+05:30', end: '2027-03-11T23:59:00+05:30', venue: { ...venue, area: 'The Riverside Deck' }, dress: 'Shimmer & sequins', text: 'Music, dance-offs between the families and a bonfire by the river.', photo: U('1587012521796-6359d3678f2a') },
    { id: 'wedding', name: 'The Wedding', phase: 'full', start: '2027-03-12T20:30:00+05:30', end: '2027-03-13T01:00:00+05:30', venue: { ...venue, area: 'The Moonlit Lawns' }, dress: 'Midnight blues & ivory', text: 'Pheras by firelight at the auspicious hour, beneath an open Himalayan sky.', photo: U('1607861884586-c7cfaed16290'), isMain: true },
    { id: 'afterparty', name: 'The Afterglow', phase: 'half', start: '2027-03-13T01:00:00+05:30', end: '2027-03-13T04:00:00+05:30', venue: { ...venue, area: 'The Stargazing Terrace' }, dress: 'Come as you are', text: 'Late-night chai, a telescope, and dancing until the stars fade.', photo: U('1473652502225-6b6af0664e32') },
  ],

  venue: {
    ...venue,
    photo: U('1574482211311-45a2169db57c'),
    description: 'Perched above the Ganga in the Himalayan foothills, far from city lights — the darkest, starriest sky we could find.',
    travel: 'Dehradun (Jolly Grant) airport is 50 minutes away. Cars will be arranged for all guests.',
  },

  finale: {
    photo: U('1769230375941-55a7f556d7f1'),
    message: 'Of all the stars in the sky, we are grateful for the ones who shine in our lives — you. Come, light up our night.',
  },
};

export const mainEvent = wedding.events.find((e) => e.isMain);
