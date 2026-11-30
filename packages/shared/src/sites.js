/**
 * Site registry: the single source of truth for ports and dashboard cards.
 * Change a port here and both the Vite dev server and the dashboard link follow.
 */
export const PORTS = {
  dashboard: 5170,
  ivory: 5171,
  royal: 5172,
  editorial: 5173,
};

export const sites = [
  {
    id: 'ivory',
    port: PORTS.ivory,
    path: 'ivory/',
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
