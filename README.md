# The Invitation Atelier

A dashboard of bespoke, cinematic Indian invitation and wishes websites — weddings, birthdays, baby shower,
naming ceremony, first birthday and family functions. Every design is its own React app; the dashboard cards open them.

**Live:** <https://raiden-56.github.io/wedding-invitation/>

Built with **React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide icons, Lenis** smooth scrolling and
**canvas-confetti**.

## The collection

| Category | Design | Folder | Local port | Hosted path |
| --- | --- | --- | --- | --- |
| — | **Dashboard** | `apps/dashboard` | 5170 | `/` |
| Wedding | I · Ivory & Gold | `apps/ivory-gold` | 5171 | `/ivory/` |
| Wedding | II · Royal Burgundy | `apps/royal-burgundy` | 5172 | `/royal/` |
| Wedding | III · The Editorial | `apps/editorial` | 5173 | `/editorial/` |
| Wedding | IV · Botanical Garden | `apps/garden` | 5174 | `/garden/` |
| Wedding | V · Celestial Night | `apps/celestial` | 5175 | `/celestial/` |
| Wedding | VI · Kasavu Kerala | `apps/kasavu` | 5176 | `/kasavu/` |
| Wedding | VII · Bollywood Premiere | `apps/bollywood` | 5177 | `/bollywood/` |
| Birthday | Pastel Dreams | `apps/birthday-pastel` | 5178 | `/birthday-pastel/` |
| Birthday | Love Letter | `apps/birthday-love` | 5179 | `/birthday-love/` |
| Birthday | Black & Gold Gala | `apps/birthday-gold` | 5180 | `/birthday-gold/` |
| Baby Shower | Little Miracle (Seemantham) | `apps/baby-shower` | 5181 | `/baby-shower/` |
| Naming Ceremony | Little Star (Namakaranam) | `apps/naming-ceremony` | 5182 | `/naming-ceremony/` |
| Family Functions | Celebrate (configurable) | `apps/family-function` | 5183 | `/family-function/` |
| First Birthday | Twinkle Little Star | `apps/fb-twinkle` | 5184 | `/first-birthday-star/` |
| First Birthday | Wild ONE (Jungle Safari) | `apps/fb-jungle` | 5185 | `/first-birthday-jungle/` |
| First Birthday | ONE-derland (Pastel Rainbow) | `apps/fb-onederland` | 5186 | `/first-birthday-onederland/` |
| First Birthday | Under the Sea | `apps/fb-sea` | 5187 | `/first-birthday-sea/` |

## Run it

Requires Node.js 20+.

```bash
npm install
npm run dev                    # every app at once, each on its own port
npm run dev:one apps/garden    # just one app
```

Open <http://localhost:5170> and pick a card. `npm run build` builds everything; `npm run preview` serves the builds.

## Personalise a design

Each app keeps all its content in **one data file** — names, dates, venues, story, photos, messages:

- Weddings: `apps/<design>/src/data/wedding.js`
- Birthdays: `apps/birthday-*/src/data/birthday.js`
- Baby shower / naming ceremony: `apps/<design>/src/data/event.js`
- First birthday: `apps/fb-*/src/data/party.js` (baby name, 12 monthly milestones with photos, "all about me" facts, party, RSVP)

**Dates** are ISO strings with the venue offset (`2027-02-13T09:15:00+05:30`); they drive the displayed times,
countdowns and calendar files. Birthdays use `'MM-DD'` and count down to the next one (or celebrate on the day).

**Photos** are Unsplash placeholders served responsively. Use your own by dropping files into the app's `public/photos/`
and referencing them as `'/photos/name.jpg'`.

**Music** (birthday, first birthday, baby shower, naming ceremony, family function): starts only after the visitor taps, with play/pause and mute
controls. With `music: null` a built-in music-box melody plays (Happy Birthday, Twinkle Twinkle or a lullaby, all public domain, no file
needed). To use your own song, put an mp3 in `public/music/` and set `music: '/music/song.mp3'`.

**RSVP** (Botanical Garden, Bollywood, every first birthday): set `rsvp.whatsapp` (country code + number) and `rsvp.email` — the form composes
the reply and opens WhatsApp or the mail app.

**Name reveal** (naming ceremony): `nameReveal.enabled: false` hides it; `keepSecret: true` shows "The Name Will Be
Revealed Soon".

## Shared package (`packages/shared`)

```
src/sites.js              Ports, hosted paths, categories and dashboard cards (single source of truth)
src/hooks/                useCountdown, useCopyToClipboard, useLockBodyScroll, useScrolled, useActiveSection
src/utils/calendar.js     .ics generation/download, Google Calendar links
src/utils/maps.js         Google / Apple Maps directions, map embeds
src/utils/format.js       Venue-time-zone dates, birthdayStatus()
src/utils/rsvp.js         WhatsApp / email RSVP links
src/components/           Img, Lightbox, SiteNav, Reveal / ImageReveal / Line motion primitives
src/celebration/          Background music, confetti & fireworks, Floaters, Cake, GiftBox, Envelope, useTypewriter
src/firstbirthday/        FirstBirthdayApp: shared first-birthday sections themed by each app's colour tokens
vite.js                   Shared Vite config: local ports vs GitHub Pages sub-folders
```

## Adding a new design

1. Copy an app folder in `apps/` and rename it (and its `package.json` name).
2. Add an entry to `sites` in `packages/shared/src/sites.js` (id, port, path, category, card text) and the
   id → folder mapping in `scripts/assemble-pages.mjs`; set `appConfig('<id>', command)` in its `vite.config.js`.
3. `npm install`, then `npm run dev`. Scripts discover apps automatically.

## Hosting (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy-pages.yml`: it builds all apps with
`PAGES_REPO=<repo> npm run build:pages` and publishes `_site/` to the `gh-pages` branch, which Pages serves.
