/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the baby shower invitation.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  music: '/music/your-song.mp3' (in public/) or null for the built-in lullaby.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const event = {
  timeZone: 'Asia/Kolkata',
  ceremonyName: 'Seemantham',
  altNames: 'Baby Shower · Godh Bharai',
  parents: { mother: 'Priya', father: 'Karthik', full: 'Priya & Karthik Raghunathan' },
  music: null,

  intro: 'Something Beautiful Is On The Way...',
  heroTitle: 'You’re Invited to Celebrate Our Little Miracle',
  hero: { photo: U('1782478971860-869c2a0b8c7d'), alt: 'Priya and Karthik by the sea at sunset' },

  grandparents: [
    { side: 'Maternal grandparents', names: 'Smt. Vasanthi & Sri. Ramesh Iyer' },
    { side: 'Paternal grandparents', names: 'Smt. Lalitha & Sri. Raghunathan Srinivasan' },
  ],
  hosts: 'The Iyer & Raghunathan families',
  invitation:
    'With hearts full of joy and gratitude, we invite you to the Seemantham of our beloved Priya. Please join us to shower the mother-to-be with blessings, bangles and love as we await our little one.',

  start: '2027-03-07T10:30:00+05:30',
  end: '2027-03-07T14:00:00+05:30',
  muhurtham: '10:30 AM – 11:15 AM',
  note: 'Followed by a traditional lunch. Bangle ceremony (valaikappu) for all the ladies!',
  venue: {
    name: 'The Leela Palace Bengaluru',
    area: 'The Royal Garden',
    address: '23 HAL Old Airport Road, Kodihalli, Bengaluru, Karnataka 560008',
    lat: 12.9606,
    lng: 77.6484,
  },

  story: {
    title: 'A Little Miracle Is On The Way',
    text: [
      'Nine months of dreaming, a thousand little kicks and one very excited family.',
      'We have painted the nursery twice, argued over names (lovingly) and already bought far too many tiny socks.',
      'Soon there will be one more heartbeat in our home — and we want the people we love most to bless that little heart before it arrives.',
    ],
    photos: [U('1528218635780-5952720c9729'), U('1532706302136-347336b002ec'), U('1555961064-4bc7ec634bbc')],
  },

  gallery: [
    { src: U('1782786399834-71935f1175cb'), caption: 'Among the wildflowers' },
    { src: U('1705746402014-a3f53dc61638'), caption: 'Counting the kicks' },
    { src: U('1688053579473-51af77337561'), caption: 'All heart' },
    { src: U('1782478971847-35f3c9653e86'), caption: 'Sunset by the sea' },
    { src: U('1767070805821-60c701885151'), caption: 'The shower table' },
    { src: U('1768776183122-95c7d3adbf3e'), caption: 'B·A·B·Y' },
    { src: U('1543346242-2b8e41fb91ca'), caption: 'The nursery mobile' },
    { src: U('1622290319146-7b63df48a635'), caption: 'Tiny clothes, big love' },
    { src: U('1782786660997-310b82070508'), caption: 'Golden hour together' },
  ],

  blessing: 'Your Love, Blessings and Presence Will Make This Day Even More Special.',
  closing: 'We Can’t Wait to Celebrate With You!',
};
