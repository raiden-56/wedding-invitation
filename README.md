# The Invitation Atelier

A dashboard plus three bespoke, cinematic Indian wedding invitation websites.
Each invitation is its own React app on its own port; the dashboard cards redirect to them.

| App | Folder | Port | Style |
| --- | --- | --- | --- |
| **Atelier dashboard** | `apps/dashboard` | **5170** | Collection page with three cards |
| **I · Ivory & Gold** | `apps/ivory-gold` | **5171** | Classic luxury: ivory, beige, champagne gold, wax-sealed envelope |
| **II · Royal Burgundy** | `apps/royal-burgundy` | **5172** | Palace royale: burgundy & gold, opening palace doors, four events |
| **III · The Editorial** | `apps/editorial` | **5173** | Minimal magazine: oversized Bodoni, whitespace, photo essay |

Built with **React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide icons and Lenis** smooth scrolling.

## Run it

Requires Node.js 20+.

```bash
npm install
npm run dev          # starts all four apps at once
```

Then open <http://localhost:5170> and pick a card.

Run a single app: `npm run dev:dashboard`, `npm run dev:ivory`, `npm run dev:royal`, `npm run dev:editorial`.

Production: `npm run build` then `npm run preview` (same ports).
To test on a phone on the same Wi-Fi, add `--host` to an app's `dev` script.

## Live site (GitHub Pages)

<https://raiden-56.github.io/wedding-invitation/>

On GitHub Pages everything is one static site, so instead of ports each invitation lives in a sub-folder:

| App | URL |
| --- | --- |
| Dashboard | `/wedding-invitation/` |
| Ivory & Gold | `/wedding-invitation/ivory/` |
| Royal Burgundy | `/wedding-invitation/royal/` |
| The Editorial | `/wedding-invitation/editorial/` |

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds all four apps with
`PAGES_REPO=<repo> npm run build:pages` and publishes the combined `_site/` folder to the `gh-pages` branch.
GitHub Pages serves that branch (Settings → Pages → Source: *Deploy from a branch* → `gh-pages` / root).

To build the hosted version locally: `PAGES_REPO=wedding-invitation npm run build:pages` (output in `_site/`).

## Personalise an invitation

All content lives in one file per invitation. Change names, families, dates, venues, story and photos there; nothing else needs editing.

- `apps/ivory-gold/src/data/wedding.js`
- `apps/royal-burgundy/src/data/wedding.js`
- `apps/editorial/src/data/wedding.js`

**Dates** are ISO strings with the venue's offset, e.g. `2027-02-13T09:15:00+05:30`. They drive the displayed dates/times, the live countdown and the calendar files. Times always display in the venue's time zone (`timeZone`), whatever the guest's location.

**Venues** take `name`, `address` and optional `lat`/`lng`. With coordinates, directions are pin-exact; without them, Google/Apple Maps search the name and address.

**Photos** are Unsplash placeholders, served responsively (auto WebP/AVIF, sized `srcset`). To use your own, drop files in the app's `public/photos/` and reference them as `'/photos/hero.jpg'`.

**Ports** are defined once in `packages/shared/src/sites.js` (`PORTS`); the Vite servers and dashboard links both read from it. Dashboard card text, cover images and palettes are there too.

## What's inside

```
packages/shared/        Shared logic used by every invitation
  src/hooks/            useCountdown, useCopyToClipboard, useLockBodyScroll, useScrolled, useActiveSection
  src/utils/calendar.js .ics generation + download, Google Calendar links
  src/utils/maps.js     Google Maps / Apple Maps directions, map embeds
  src/utils/format.js   Venue-time-zone date formatting
  src/utils/scroll.js   Lenis smooth scroll + scrollToId
  src/components/       <Img> (responsive, lazy, fade-in) and <Lightbox> (keyboard + swipe)
  src/sites.js          Port + dashboard registry
apps/<invitation>/src/
  data/wedding.js       ← all editable content
  components/           One file per section (Intro, Hero, Invitation, Story, Gallery, ...)
```

### Features by invitation

- **Ivory & Gold**: wax-seal envelope opening, hero with Ken Burns zoom, formal invitation card with muhurtham, four-chapter love story with arched frames, masonry gallery + lightbox, ceremony details with live countdown, Google/Apple Maps, copy address, .ics, separate reception section, finale.
- **Royal Burgundy**: palace doors that swing open from a gold seal, letterboxed cinematic title, families' invitation with Devanagari invocation, scroll-drawn journey timeline, full-screen auto-playing gallery with thumbnails + lightbox, Haldi / Mehendi / Wedding / Reception cards each with directions and calendar, dial countdown, venue map embed, "all events" .ics download.
- **The Editorial**: minimal cover with rotating "open" button, magazine-cover hero, typographic invitation, alternating editorial timeline, asymmetric photo essay + lightbox, wedding-day details with countdown, full-bleed reception, thank-you spread, full-screen menu.
