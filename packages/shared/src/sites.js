/**
 * Site registry: the single source of truth for ports and dashboard cards.
 * Change a port here and both the Vite dev server and the dashboard link follow.
 */
export const PORTS = {
  dashboard: 5170,
  ivory: 5171,
  royal: 5172,
  editorial: 5173,
  garden: 5174,
  celestial: 5175,
  kasavu: 5176,
  bollywood: 5177,
  birthdayPastel: 5178,
  birthdayLove: 5179,
  birthdayGold: 5180,
  babyshower: 5181,
  naming: 5182,
  celebrate: 5183,
  fbTwinkle: 5184,
  fbJungle: 5185,
  fbOnederland: 5186,
  fbSea: 5187,
};

export const sites = [
  {
    id: 'ivory',
    port: PORTS.ivory,
    path: 'ivory/',
    category: 'wedding',
    number: 'I',
    name: 'Ivory & Gold',
    style: 'Classic Luxury',
    couple: 'Aarohi & Kabir',
    date: '13 February 2027',
    place: 'Chennai',
    description:
      'A luxury digital wedding card in ivory, warm beige and champagne gold. Wax-sealed envelope, love story in four chapters, muhurtham details and a live countdown.',
    cover: 'https://images.unsplash.com/photo-1722952934708-749c22eb2e58',
    palette: ['#FBF7F0', '#E9DCC6', '#C8A96A', '#5B4636'],
    features: ['Wax seal envelope', 'Love story', 'Masonry gallery', 'Countdown'],
  },
  {
    id: 'royal',
    port: PORTS.royal,
    path: 'royal/',
    category: 'wedding',
    number: 'II',
    name: 'Royal Burgundy',
    style: 'Palace Royale',
    couple: 'Meera & Rajveer',
    date: '5 March 2027',
    place: 'Udaipur',
    description:
      'A cinematic royal celebration in deep burgundy and antique gold. Palace doors open to Haldi, Mehendi, the Pheras and a grand Reception.',
    cover: 'https://images.unsplash.com/photo-1756190564669-215843660e93',
    palette: ['#3A0A14', '#7A1F2B', '#D4AF6A', '#F3E8D2'],
    features: ['Palace door opening', 'Four event cards', 'Cinematic gallery', 'Venue map'],
  },
  {
    id: 'editorial',
    port: PORTS.editorial,
    path: 'editorial/',
    category: 'wedding',
    number: 'III',
    name: 'The Editorial',
    style: 'Minimal Magazine',
    couple: 'Isha & Arjun',
    date: '24 April 2027',
    place: 'Goa',
    description:
      'A wedding told like a luxury magazine issue. Oversized serif type, generous whitespace, an asymmetric photo essay and quiet, precise motion.',
    cover: 'https://images.unsplash.com/photo-1767790693955-bb886f16dce9',
    palette: ['#F6F3EE', '#E8E1D6', '#A8A29A', '#141210'],
    features: ['Magazine cover hero', 'Editorial timeline', 'Asymmetric grid', 'Full-screen menu'],
  },
  {
    id: 'garden',
    port: PORTS.garden,
    path: 'garden/',
    category: 'wedding',
    number: 'IV',
    name: 'Botanical Garden',
    style: 'Garden Romance',
    couple: 'Ananya & Rohan',
    date: '20 February 2027',
    place: 'Jaipur',
    description:
      'A daytime garden wedding in sage, blush and cream. Hand-drawn botanicals, a leafy gate that parts open, Mehendi-to-Pheras events and a WhatsApp RSVP.',
    cover: 'https://images.unsplash.com/photo-1769500811478-f7d0f896d1a2',
    palette: ['#F7F3EC', '#C9D5C0', '#E9C4BE', '#3F5243'],
    features: ['Garden gate opening', 'Polaroid gallery', 'Event itinerary', 'WhatsApp RSVP'],
  },
  {
    id: 'celestial',
    port: PORTS.celestial,
    path: 'celestial/',
    category: 'wedding',
    number: 'V',
    name: 'Celestial Night',
    style: 'Midnight Stars',
    couple: 'Tara & Vivaan',
    date: '12 March 2027',
    place: 'Rishikesh',
    description:
      'A night wedding under the stars in midnight blue and silver. A live starfield, a moon you touch to begin, constellation timeline and sparkler finale.',
    cover: 'https://images.unsplash.com/photo-1769230375941-55a7f556d7f1',
    palette: ['#0B1026', '#1C2550', '#C9CFE6', '#E8C987'],
    features: ['Live starfield', 'Moon opening', 'Constellation timeline', 'Night countdown'],
  },
  {
    id: 'kasavu',
    port: PORTS.kasavu,
    path: 'kasavu/',
    category: 'wedding',
    number: 'VI',
    name: 'Kasavu Kerala',
    style: 'Temple Tradition',
    couple: 'Lakshmi & Arjun',
    date: '18 April 2027',
    place: 'Guruvayur, Kerala',
    description:
      'A Kerala temple wedding in kasavu cream and gold, with banana-leaf green. Light the nilavilakku to begin; muhurtham, sadya and backwater reception follow.',
    cover: 'https://images.unsplash.com/photo-1764286954620-28029fbae9b6',
    palette: ['#FBF6EA', '#E7D3A1', '#B88A2E', '#2F5D3A'],
    features: ['Lamp-lighting opening', 'Kasavu borders', 'Sadya menu', 'Muhurtham countdown'],
  },
  {
    id: 'bollywood',
    port: PORTS.bollywood,
    path: 'bollywood/',
    category: 'wedding',
    number: 'VII',
    name: 'Bollywood Premiere',
    style: 'Retro Cinema',
    couple: 'Simran & Raj',
    date: '8 May 2027',
    place: 'Mumbai',
    description:
      'The wedding as a blockbuster premiere: a film-reel countdown, hand-painted poster hero, "Starring" cast, showtimes for every function and a ticket-style RSVP.',
    cover: 'https://images.unsplash.com/photo-1599462616558-2b75fd26a283',
    palette: ['#F4E7CF', '#E2A72E', '#B3261E', '#1D3B44'],
    features: ['Film-reel intro', 'Poster hero', 'Showtimes', 'Ticket RSVP'],
  },

  /* ───────────── Birthday wishes ───────────── */
  {
    id: 'birthdayPastel',
    port: PORTS.birthdayPastel,
    path: 'birthday-pastel/',
    category: 'birthday',
    number: 'I',
    name: 'Pastel Dreams',
    style: 'Magical Surprise',
    couple: 'For Aanya',
    date: 'Her birthday · 14 December',
    place: 'A gift of memories',
    description:
      'A magical surprise in pastel pink, lavender and champagne gold: a glowing gift box opens, balloons float, the candles wait for a wish, and one last surprise.',
    cover: 'https://images.unsplash.com/photo-1603862018057-8a1ae272751a',
    palette: ['#FFF8F5', '#F9D3DF', '#D9C8F0', '#C9A45C'],
    features: ['Gift box opening', 'Make a wish cake', 'Memory gallery', 'Music player'],
  },
  {
    id: 'birthdayLove',
    port: PORTS.birthdayLove,
    path: 'birthday-love/',
    category: 'birthday',
    number: 'II',
    name: 'Love Letter',
    style: 'Romantic Surprise',
    couple: 'For Meher',
    date: 'Her birthday · 2 February',
    place: 'From your favourite person',
    description:
      'A digital love letter: a heart-sealed envelope, rose petals, a typed letter, reasons you are special, a candle wish and a mystery gift box.',
    cover: 'https://images.unsplash.com/photo-1540076156429-35ffe82b7870',
    palette: ['#FFF7F3', '#F7C6CF', '#E79AA8', '#D8B26E'],
    features: ['Heart-seal envelope', 'Typed love letter', 'Reason cards', 'Mystery gift'],
  },
  {
    id: 'birthdayGold',
    port: PORTS.birthdayGold,
    path: 'birthday-gold/',
    category: 'birthday',
    number: 'III',
    name: 'Black & Gold Gala',
    style: 'Luxury Celebration',
    couple: 'For Arya',
    date: 'Her birthday · 21 January',
    place: 'An extraordinary day',
    description:
      'An ultra-premium black-and-gold celebration with gold particles, a cinematic hero, a story timeline, a gilded cake and golden fireworks.',
    cover: 'https://images.unsplash.com/photo-1622207691293-5cd80466dab3',
    palette: ['#0B0B0C', '#1E1E21', '#D4AF6A', '#F3E6C5'],
    features: ['Gold particles', 'Story timeline', 'Golden gift', 'Fireworks finale'],
  },

  /* ───────────── Baby shower ───────────── */
  {
    id: 'babyshower',
    port: PORTS.babyshower,
    path: 'baby-shower/',
    category: 'babyshower',
    number: 'I',
    name: 'Little Miracle',
    style: 'Seemantham · Godh Bharai',
    couple: 'Priya & Karthik',
    date: '7 March 2027',
    place: 'Bengaluru',
    description:
      'A soft pastel baby shower in pink, baby blue and lavender: a floral-sealed envelope, a story of the little one on the way, ceremony details and blessings.',
    cover: 'https://images.unsplash.com/photo-1782478971860-869c2a0b8c7d',
    palette: ['#FFF9F6', '#F8D5E0', '#CFE4F5', '#D9CCF0'],
    features: ['Floral envelope', 'Baby story', 'Ceremony details', 'Lullaby music'],
  },

  /* ───────────── Naming ceremony ───────────── */
  {
    id: 'naming',
    port: PORTS.naming,
    path: 'naming-ceremony/',
    category: 'naming',
    number: 'I',
    name: 'Little Star',
    style: 'Namakaranam · Naamkaran',
    couple: 'Baby of Divya & Aditya',
    date: '20 December 2026',
    place: 'Mysuru',
    description:
      'A traditional naming ceremony in ivory, antique gold and pastel yellow: a golden cradle opening, the little one’s story and an interactive name reveal.',
    cover: 'https://images.unsplash.com/photo-1773243086679-20c427d28092',
    palette: ['#FFFBF2', '#F6E7B8', '#F7D1BA', '#B8862E'],
    features: ['Golden cradle opening', 'Name reveal', 'Baby gallery', 'Muhurtham countdown'],
  },

  /* ───────────── Family functions (one configurable system) ───────────── */
  {
    id: 'celebrate',
    port: PORTS.celebrate,
    path: 'family-function/',
    category: 'family',
    number: 'I',
    name: 'Celebrate',
    style: 'Any occasion, one config',
    couple: 'The Sharma Family',
    date: 'Housewarming · Engagement · more',
    place: 'Switch themes live',
    description:
      'One configurable invitation system for six occasions — housewarming, engagement, baby shower, naming ceremony, wedding and birthday — each with its own colours, decorations and opening.',
    cover: 'https://images.unsplash.com/photo-1758523671285-9ff3f4e0ff38',
    palette: ['#FBF5EC', '#E8B04B', '#9E3D22', '#3D5A40'],
    features: ['6 occasion themes', 'Central config', 'Toggle sections', 'Live theme switch'],
  },

  /* ───────────── First birthday ───────────── */
  {
    id: 'fbTwinkle',
    port: PORTS.fbTwinkle,
    path: 'first-birthday-star/',
    category: 'firstbirthday',
    number: 'I',
    name: 'Twinkle Little Star',
    style: 'Starry Night',
    couple: 'Aarav turns ONE',
    date: '16 January 2027',
    place: 'Bengaluru',
    description:
      'A dreamy navy-and-gold night sky: light up the stars to begin, a month-by-month first year, a one-candle cake smash and a WhatsApp RSVP.',
    cover: 'https://images.unsplash.com/photo-1660476234296-9758ede11977',
    palette: ['#F6F4FB', '#2E3A7B', '#F2C75C', '#E7E9F7'],
    features: ['Star-lighting intro', '12 milestones', 'Cake smash', 'Twinkle melody'],
  },
  {
    id: 'fbJungle',
    port: PORTS.fbJungle,
    path: 'first-birthday-jungle/',
    category: 'firstbirthday',
    number: 'II',
    name: 'Wild ONE',
    style: 'Jungle Safari',
    couple: 'Vihaan turns ONE',
    date: '6 February 2027',
    place: 'Gurugram',
    description:
      'A sunny jungle safari with leafy frames and cuddly animals: part the leaves to enter, roar through the first year and RSVP for the wild party.',
    cover: 'https://images.unsplash.com/photo-1617331140180-e8262094733a',
    palette: ['#FBF6E9', '#3E7B3A', '#F4B942', '#E7F0D8'],
    features: ['Jungle leaves intro', 'Animal friends', 'Milestones', 'RSVP'],
  },
  {
    id: 'fbOnederland',
    port: PORTS.fbOnederland,
    path: 'first-birthday-onederland/',
    category: 'firstbirthday',
    number: 'III',
    name: 'ONE-derland',
    style: 'Pastel Rainbow',
    couple: 'Anaya turns ONE',
    date: '13 March 2027',
    place: 'Mumbai',
    description:
      'A whimsical pastel rainbow world: a hot-air balloon floats you in, clouds drift by and every month of Anaya’s first year gets its moment.',
    cover: 'https://images.unsplash.com/photo-1552788960-65fcafe071a5',
    palette: ['#FFF7FB', '#E05A92', '#8FD3F4', '#FDE6F0'],
    features: ['Balloon float intro', 'Rainbow hero', 'Milestones', 'Cake smash'],
  },
  {
    id: 'fbSea',
    port: PORTS.fbSea,
    path: 'first-birthday-sea/',
    category: 'firstbirthday',
    number: 'IV',
    name: 'Under the Sea',
    style: 'Ocean Splash',
    couple: 'Kiaan turns ONE',
    date: '3 April 2027',
    place: 'Kochi',
    description:
      'A splashy ocean adventure: dive in past bubbles and a friendly whale, through a porthole hero, a first-year voyage and a party by the backwaters.',
    cover: 'https://images.unsplash.com/photo-1780329930345-19a7f25e5fc6',
    palette: ['#F2FAFC', '#1679A8', '#FFC27A', '#D9F1F6'],
    features: ['Dive-in intro', 'Bubbles & whale', 'Milestones', 'RSVP'],
  },
];

/** Sites shown on the dashboard (drafts are hidden). */
export const publishedSites = sites.filter((s) => !s.draft);

/** Dashboard groups, in display order. */
export const categories = [
  { id: 'wedding', title: 'Wedding Invitations', blurb: 'Seven bespoke wedding experiences, from palace royale to temple tradition.' },
  { id: 'birthday', title: 'Birthday Wishes', blurb: 'Personal birthday surprises with music, candles to blow out and a last secret.' },
  { id: 'babyshower', title: 'Baby Shower', blurb: 'Seemantham and Godh Bharai invitations for the little one on the way.' },
  { id: 'naming', title: 'Naming Ceremony', blurb: 'Namakaranam invitations with an interactive name reveal.' },
  { id: 'firstbirthday', title: 'First Birthday', blurb: 'Adorable first-birthday invitations with a month-by-month first year, a cake smash and RSVP.' },
  { id: 'family', title: 'Family Functions', blurb: 'One configurable system for housewarmings, engagements and every family occasion.' },
];

/**
 * When built for GitHub Pages, Vite defines __SITE_ROOT__ (e.g. '/wedding-invitation/') and every
 * app lives in a sub-folder of one site. Locally it is '' and each app runs on its own port.
 */
// eslint-disable-next-line no-undef
const SITE_ROOT = typeof __SITE_ROOT__ !== 'undefined' ? __SITE_ROOT__ : '';
export const isHosted = Boolean(SITE_ROOT);

/** URL for a port on the same host the visitor is using (works on localhost and LAN). Ends with '/'. */
function portUrl(port) {
  if (typeof window === 'undefined') return `http://localhost:${port}/`;
  const { protocol, hostname } = window.location;
  return `${protocol}//${hostname}:${port}/`;
}

/** Where an invitation lives: its own port locally, its sub-folder when hosted. Ends with '/'. */
export function siteUrl(site) {
  return SITE_ROOT ? `${SITE_ROOT}${site.path}` : portUrl(site.port);
}

export function dashboardUrl() {
  return SITE_ROOT || portUrl(PORTS.dashboard);
}
