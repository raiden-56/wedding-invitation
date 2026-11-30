/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the naming ceremony invitation.
 *  nameReveal.enabled: false hides the reveal section entirely.
 *  nameReveal.keepSecret: true shows "The Name Will Be Revealed Soon" instead of the name.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  music: '/music/your-song.mp3' (in public/) or null for the built-in lullaby.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const event = {
  timeZone: 'Asia/Kolkata',
  ceremonyName: 'Namakaranam',
  altNames: 'Naming Ceremony · Naamkaran',
  invocation: '॥ श्री गणेशाय नमः ॥',
  parents: { mother: 'Divya', father: 'Aditya', full: 'Divya & Aditya Rao' },
  music: null,

  intro: 'A New Little Star Has Arrived...',
  heroTitle: 'With Joy in Our Hearts, We Invite You...',
  announcement: 'We have been blessed with a baby girl',
  hero: { photo: U('1773243086679-20c427d28092'), alt: 'Our newborn sleeping peacefully' },

  grandparents: [
    { side: 'Paternal grandparents', names: 'Smt. Shobha & Sri. Venkatesh Rao' },
    { side: 'Maternal grandparents', names: 'Smt. Usha & Sri. Prakash Hegde' },
  ],
  invitation:
    'With the blessings of the Almighty and our elders, we joyfully invite you and your family to the Namakaranam of our daughter. Your presence and blessings will make this sacred day complete.',

  baby: {
    photo: U('1604917621956-10dfa7cce2e7'),
    born: '2026-11-22T06:42:00+05:30',
    details: [
      ['Born', 'Sunday, 22 November 2026'],
      ['Time', '6:42 AM'],
      ['Weight', '3.1 kg'],
      ['Nakshatra', 'Rohini'],
      ['Place', 'Mysuru'],
    ],
    message: 'Ten tiny fingers, ten tiny toes and a heart that has already stolen ours. Our little girl arrived with the sunrise — and every day since has been brighter.',
  },

  nameReveal: {
    enabled: true,
    keepSecret: false,
    name: 'Aadhya',
    regional: [
      { script: 'Kannada', text: 'ಆದ್ಯಾ', font: 'kannada' },
      { script: 'Sanskrit', text: 'आद्या', font: 'deva' },
    ],
    meaning: '“The first power; the beginning of everything beautiful.”',
  },

  gallery: [
    { src: U('1510154221590-ff63e90a136f'), caption: 'Tiny toes' },
    { src: U('1470116945706-e6bf5d5a53ca'), caption: 'Holding on' },
    { src: U('1770059706518-ece8f7264055'), caption: 'Sweet dreams' },
    { src: U('1543342384-1f1350e27861'), caption: 'Our family of three' },
    { src: U('1533483595632-c5f0e57a1936'), caption: 'First sunbeam' },
    { src: U('1773243086564-a444f7d8a61b'), caption: 'In Papa’s arms' },
    { src: U('1582486225644-aeacf6aa0b1b'), caption: 'Forever hand' },
    { src: U('1770831208183-92f98cf3845b'), caption: 'Little footsteps' },
  ],

  start: '2026-12-20T11:05:00+05:30',
  end: '2026-12-20T14:00:00+05:30',
  muhurtham: '11:05 AM – 11:50 AM',
  note: 'Cradle ceremony (thottil) followed by lunch.',
  venue: {
    name: 'Radisson Blu Plaza Hotel Mysore',
    area: 'The Banquet Hall',
    address: '1 MG Road, Lakshmipuram, Mysuru, Karnataka 570010',
    lat: 12.2935,
    lng: 76.6575,
  },

  blessing: 'Your Blessings Will Make Our Little One’s Day Even More Special.',
  blessingText: 'May she grow in health, wisdom and kindness, and may her name always bring her light.',
  closing: 'Join Us to Celebrate Our Little Bundle of Joy!',
  finalPhoto: U('1773243086631-962baefccd8a'),
};
