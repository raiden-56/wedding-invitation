/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the love-letter birthday.
 *  birthday: 'MM-DD'. music: '/music/your-song.mp3' (in public/) or null for the built-in melody.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const birthday = {
  name: 'Meher',
  nickname: 'My Favourite Person',
  birthday: '02-02',
  from: 'Forever yours, Kabir',
  music: null,

  intro: 'A Little Something Made Just For You',
  subtitle: 'Another year of your laugh, your kindness and the way you make ordinary days feel like poetry.',
  hero: { photo: U('1540076156429-35ffe82b7870'), alt: 'Meher and Kabir' },

  memories: [
    { src: U('1541089404510-5c9a779841fc'), caption: 'The first hug', note: '14 Feb 2021' },
    { src: U('1501901609772-df0848060b33'), caption: 'Piggyback rides', note: 'Goa, 2021' },
    { src: U('1525206809752-65312b959c88'), caption: 'Lazy Sundays', note: 'Home, 2022' },
    { src: U('1513279922550-250c2129b13a'), caption: 'Candlelit promises', note: 'Our anniversary' },
    { src: U('1521033719794-41049d18b8d4'), caption: 'Chasing sunsets', note: 'Varkala, 2023' },
    { src: U('1496602910407-bacda74a0fe4'), caption: 'Golden hour', note: 'Coorg, 2023' },
    { src: U('1426543881949-cbd9a76740a4'), caption: 'Hand in hand', note: 'Always' },
    { src: U('1615966650071-855b15f29ad1'), caption: 'Dancing on the beach', note: 'Gokarna, 2024' },
    { src: U('1591969851586-adbbd4accf81'), caption: 'Lost in the light', note: 'Spiti, 2025' },
    { src: U('1543932927-a9def13a0e7c'), caption: 'Forehead kisses', note: 'Every day' },
  ],

  letter:
    'My love,\n\nHappy birthday to the person who turns my worst days into stories we laugh about later. You are my calm and my adventure, my favourite hello and my hardest goodbye.\n\nThank you for every cup of chai you made when I was too tired, every song you sang off-key, every time you held my hand without asking why.\n\nThis year I hope you get everything you wish for — and I hope I get to be right beside you for all of it.',

  reasons: [
    { title: 'Your laugh', text: 'It is my favourite sound in the whole world. I would do anything to hear it.' },
    { title: 'Your kindness', text: 'You notice the people everyone else forgets, and you make them feel seen.' },
    { title: 'Your courage', text: 'You do the scary things anyway. You make me braver just by being you.' },
    { title: 'Your midnight chats', text: 'Our best conversations happen at 2 AM, and I would not trade one of them.' },
    { title: 'The way you dance', text: 'Badly, joyfully, everywhere — kitchens, parking lots, weddings.' },
    { title: 'How you love', text: 'Completely. Loudly. Without holding anything back.' },
  ],

  wishLine: 'Make a wish, my love — I hope every one comes true.',

  surprise: {
    title: 'Pack your bags',
    message: 'Paris is waiting. Two tickets, one week, and every croissant you can eat. We leave on the 10th.',
    photos: [U('1591969851586-adbbd4accf81'), U('1513279922550-250c2129b13a'), U('1541089404510-5c9a779841fc')],
  },

  finale: {
    photo: U('1496602910407-bacda74a0fe4'),
    line: 'Happy Birthday, You Deserve All the Happiness in the World.',
  },
};
