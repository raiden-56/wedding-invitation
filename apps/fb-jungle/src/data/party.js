/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to personalise the first-birthday invitation.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 *  music: '/music/your-song.mp3' (in public/) or null for the built-in melody.
 *  rsvp.whatsapp: country code + number, digits only.
 * ─────────────────────────────────────────────────────────────
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

const MONTHS = [
  'Hello, world! Milk, naps, repeat',
  'My very first smile',
  'Discovered my own hands',
  'Rolled over all by myself',
  'Giggles at peekaboo',
  'First taste of mashed banana',
  'Sitting up like a big kid',
  'Off I crawl!',
  'Waving bye-bye to everyone',
  'My first word: “Amma”',
  'Standing tall (holding on)',
  'First wobbly steps',
];

const photos = [
  '1773243086577-5a98bc868a2f',
  '1630304565761-d6f8d5a0facd',
  '1630305131239-c8df91783f10',
  '1780329927263-b544c4c415fc',
  '1778076115016-4253671abfd1',
  '1503454537195-1dcabb73ffb9',
  '1774641374303-a7fb383d9d3e',
  '1611957082175-f86766b052ba',
  '1631032024590-140cc8dd4b32',
  '1596066190600-3af9aadaaea1',
  '1508883006770-5e013e5e6f73',
  '1508882747552-5bd783c3f581'
];

export const party = {
  timeZone: 'Asia/Kolkata',
  melody: 'birthday',
  music: null,

  baby: { name: 'Vihaan', photo: U('1774641373821-1fc8fdec8e68') },
  hero: { photo: U('1617331140180-e8262094733a'), tagline: 'Our little cub has had one wild, wonderful year. Let’s go on a safari!' },
  invitation: {
    hosts: 'Pooja & Rohit Malhotra',
    text: 'Grab your binoculars! Our wild one is turning ONE and we’re throwing a jungle safari party — with games, animal friends and a very messy cake smash.',
  },

  milestones: MONTHS.map((text, i) => ({ month: i + 1, text, photo: U(photos[i]) })),

  facts: [
    { emoji: '🦁', label: 'Nickname', value: 'Little Lion' },
    { emoji: '🧸', label: 'Favourite toy', value: 'Ellie the elephant' },
    { emoji: '🍌', label: 'Favourite food', value: 'Banana & ragi porridge' },
    { emoji: '🎶', label: 'Favourite song', value: 'Old MacDonald (the moo part)' },
    { emoji: '🗣️', label: 'First word', value: '“Amma” (Appa is still waiting)' },
    { emoji: '🐒', label: 'Superpower', value: 'Climbing everything' },
  ],

  gallery: [
    { src: U('1788462811001-ac83504f5a44'), caption: 'Party in the park' },
    { src: U('1760633549190-6f184e88d640'), caption: 'Golden hour explorer' },
    { src: U('1503463168353-9d883c7f5255'), caption: 'Sunshine and giggles' },
    { src: U('1734943842257-268c716c2701'), caption: 'The cake smash set' },
    { src: U('1734943757796-366ab4eb02b7'), caption: 'Ready, set, smash' },
    { src: U('1585850317957-069f3eb88b46'), caption: 'Mission accomplished' },
    { src: U('1774641374227-866fa0f0adf7'), caption: 'Swing time' },
  ],

  party: {
    name: 'A Wild ONE Safari Party',
    start: '2027-02-06T12:00:00+05:30',
    end: '2027-02-06T16:00:00+05:30',
    venue: { name: 'The Leela Ambience Gurugram', area: 'The Garden Terrace', address: 'Ambience Island, NH 48, Gurugram, Haryana 122002', lat: 28.5042, lng: 77.096 },
    dress: 'Safari khakis & animal prints',
    note: 'Lunch buffet, a petting-zoo corner and face painting. Cake smash at 2:30 PM!',
  },

  rsvp: { deadline: '25 January 2027', whatsapp: '919876543210', email: 'rsvp@example.com' },
  wish: 'Roar-some wishes, little cub!',

  finale: {
    photo: U('1585850317821-89f2158747ef'),
    eyebrow: 'One wild year',
    title: 'Thanks for Being Part of His Pack',
    message: 'Come roar, stomp and celebrate with our little cub.',
  },
};
