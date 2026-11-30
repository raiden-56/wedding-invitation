/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the birthday surprise.
 *  birthday: 'MM-DD' — the countdown runs to the next one and the page celebrates on the day.
 *  celebrateNow: true forces the "it's today!" celebration (handy for previewing).
 *  music: put an mp3 in /public/music and set '/music/your-song.mp3', or leave null for the
 *         built-in music-box "Happy Birthday".
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const birthday = {
  name: 'Aanya',
  birthday: '12-14',
  celebrateNow: false,
  from: 'With all our love — Mum, Papa & Rhea',
  music: null,

  intro: 'Someone Special Has a Surprise Waiting For You...',
  heroMessage: 'Today the whole world is a little brighter, because it is the day you arrived in it. Here is a little box of memories, wishes and love — all for you.',
  hero: { photo: U('1603862018057-8a1ae272751a'), alt: 'Aanya with her birthday balloon' },

  memories: [
    { src: U('1760036120428-42742c16a23c'), caption: 'The squad, always' },
    { src: U('1774290687181-665ef6740672'), caption: 'Cake first, questions later' },
    { src: U('1660234395664-0ed2948c6fb3'), caption: 'Balloons and big dreams' },
    { src: U('1768767106814-3ae533acba95'), caption: 'That laugh we love' },
    { src: U('1578922864601-79dcc7cbcea9'), caption: 'Pink everything' },
    { src: U('1727178757622-26389a0538f5'), caption: 'Gold & blush' },
    { src: U('1776162241196-baecafaeb305'), caption: 'Floating on happiness' },
    { src: U('1544155892-b2b6c64204fc'), caption: 'Glitter season' },
    { src: U('1530103862676-de8c9debad1d'), caption: 'Every colour of you' },
  ],

  letter: [
    'Dear Aanya,',
    'From the very first day, you filled our home with music and mischief.',
    'You have grown into someone so kind, so brave and so wonderfully you.',
    'We hope this year brings you adventures that make your heart race,',
    'friendships that feel like home, and quiet moments that make you smile.',
    'Never stop dreaming big, laughing loud, or dancing in the kitchen.',
    'We are so proud of you, today and every day.',
  ],

  surprise: {
    title: 'You are our favourite chapter',
    message: 'There is a weekend trip to the mountains booked in your name. Pack your bags, birthday girl — we leave on Saturday!',
  },

  wish: 'May all your dreams come true!',

  finale: {
    photo: U('1757381133477-306ae6ccc640'),
    message: 'Thank you for being the sunshine in all our days. Here is to your best year yet.',
  },
};
