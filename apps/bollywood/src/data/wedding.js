/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the Bollywood premiere invitation.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  Photos: any URL, or files in /public/photos as '/photos/name.jpg'.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

const venue = {
  name: 'The Taj Mahal Palace',
  address: 'Apollo Bandar, Colaba, Mumbai, Maharashtra 400001',
  lat: 18.9217,
  lng: 72.833,
};

export const wedding = {
  timeZone: 'Asia/Kolkata',
  hashtag: '#SimRajKiShaadi',
  bride: { first: 'Simran', full: 'Simran Ahuja' },
  groom: { first: 'Raj', full: 'Raj Malhotra' },
  initials: ['S', 'R'],
  production: 'Ahuja & Malhotra Productions',
  hindiTagline: 'शादी का सुपरहिट धमाका',
  tagline: 'Drama. Dhol. Dance. And a love story ten years in the making.',
  certificate: 'U/A · Universal Aunties',

  hero: { photo: U('1599462616558-2b75fd26a283'), alt: 'The bride and groom sharing a filmy moment' },

  cast: [
    { role: 'Introducing', name: 'Simran Ahuja', as: 'as The Bride', photo: U('1771178066479-90064d5c7b24') },
    { role: 'And', name: 'Raj Malhotra', as: 'as The Groom', photo: U('1759906766080-82b785c61f51') },
  ],
  supporting: [
    { name: 'Mrs. Pooja & Mr. Vikram Ahuja', as: 'Parents of the Bride' },
    { name: 'Mrs. Kiran & Mr. Anil Malhotra', as: 'Parents of the Groom' },
    { name: 'Dadi, Nani & every Chacha', as: 'Special Appearance' },
    { name: 'The Dhol Brothers of Dadar', as: 'Music' },
  ],

  plot: [
    { scene: 'Scene 1', title: 'The Meet-Cute', text: 'Same train, same compartment, one window seat. A fight over it turned into a 6-hour conversation from Mumbai to Pune.', photo: U('1665960213508-48f07086d49c') },
    { scene: 'Scene 2', title: 'The Interval', text: 'He moved to London. She stayed. Ten years, two time zones and a thousand voice notes later — still the window seat.', photo: U('1769776820288-6323be041a1f') },
    { scene: 'Scene 3', title: 'The Climax', text: 'He ran through a mustard field (well, Marine Drive) and proposed with a song. The whole promenade clapped.', photo: U('1722953544597-57a8ba8eed44') },
    { scene: 'Scene 4', title: 'Happily Ever After', text: 'The families have approved, the dhol is booked and the biggest premiere of the year is set. Your seat is waiting.', photo: U('1769500810743-5e5dd4fd5848') },
  ],

  stills: [
    { src: U('1463592177119-bab2a00f3ccb'), caption: 'The item number' },
    { src: U('1610173827043-9db50e0d8ef9'), caption: 'The heroine’s entry' },
    { src: U('1779060052635-a8e6b6dc0366'), caption: 'Backup dancers' },
    { src: U('1774798906854-bf23db0e73a3'), caption: 'The Holi song' },
    { src: U('1570212773364-e30cd076539e'), caption: 'Black & white flashback' },
    { src: U('1587012521796-6359d3678f2a'), caption: 'The sisters’ squad' },
    { src: U('1768777273847-e5d8531b7fc5'), caption: 'Sparkler sequence' },
    { src: U('1584242353192-7a1df2e855d8'), caption: 'Night shoot' },
  ],

  showtimes: [
    { id: 'mehendi', name: 'Mehendi', genre: 'Musical', start: '2027-05-06T16:00:00+05:30', end: '2027-05-06T21:00:00+05:30', venue: { ...venue, area: 'Sea Lounge Terrace' }, dress: 'Neon & florals', photo: U('1730003873829-09b4b16444c1') },
    { id: 'sangeet', name: 'Sangeet Night', genre: 'Dance Drama', start: '2027-05-07T19:30:00+05:30', end: '2027-05-08T01:00:00+05:30', venue: { ...venue, area: 'The Crystal Room' }, dress: 'Sequins & swag', photo: U('1736660605541-9fa90bf710ca') },
    { id: 'wedding', name: 'The Wedding', genre: 'Romance · Blockbuster', start: '2027-05-08T18:00:00+05:30', end: '2027-05-08T23:00:00+05:30', venue: { ...venue, area: 'The Grand Lawns' }, dress: 'Royal Indian', photo: U('1587271636175-90d58cdad458'), isMain: true },
    { id: 'reception', name: 'Reception', genre: 'Party', start: '2027-05-09T20:00:00+05:30', end: '2027-05-10T01:00:00+05:30', venue: { ...venue, area: 'The Ballroom' }, dress: 'Black tie, filmy flair', photo: U('1745573673416-66e829644ae9') },
  ],

  venue: {
    ...venue,
    photo: U('1671397186139-c1c424da54f1'),
    note: 'Valet at the Apollo Bandar entrance. The Gateway of India is right across the road — perfect for your own filmy photo.',
  },

  rsvp: { deadline: '1 April 2027', whatsapp: '919876543210', email: 'rsvp@example.com' },

  finale: {
    photo: U('1768611874147-32bc53262c38'),
    line: 'Picture abhi baaki hai, mere dost.',
    message: 'Every great film needs a full house. Come be part of ours.',
  },
};

export const mainEvent = wedding.showtimes.find((e) => e.isMain);
