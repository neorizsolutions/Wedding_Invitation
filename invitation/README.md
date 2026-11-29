# Jithin & Soumya wedding invitation

A responsive Kerala wedding invitation built with React 19, Three.js, Framer Motion, and Vite.

## Development

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

The development server runs at http://127.0.0.1:4175.

```sh
npm run format:check
npm run build
npm run preview
```

The production preview runs at http://127.0.0.1:4174. Serve `dist/` through HTTP; opening its HTML directly from the filesystem is unsupported.

## Configuration (`src/content.js`)

All wedding details, copy, media paths, and links live in `src/content.js`:

- `opening`: Opening cover label, couple names, subtitle, and button text.
- `wedding.targetIso`: Explicit ISO timestamp in `Asia/Kolkata` (`+05:30`). Currently uses `2026-09-13T00:00:00+05:30` (midnight IST fallback) until the exact ceremony muhurtham time is confirmed. Because `13 September 2026` is already past relative to the current date, the countdown displays `00` across all units with `"The celebration has begun"`. Updating `targetIso` to a future ISO timestamp enables the live countdown automatically.
- `wedding.venue`, `wedding.venueAddress`, `wedding.venueMapUrl`, `wedding.venueEmbedUrl`: Currently set to `Prasannalakshmi Kalyana Mandapam` with a venue-name Google Maps search URL and embed. Add confirmed `venueAddress` and an exact Google Maps pin/embed URL once finalized.
- `wedding.rsvpPhone`: WhatsApp destination for RSVP responses (`917736361739` / `+91 7736361739`). Guests review and send their own WhatsApp message; responses are not stored automatically.
- `wedding.publicUrl`: Deployed HTTPS website URL appended to WhatsApp invitation sharing (`wa.me/?text=...`). Leave empty until deployed; `localhost`, `127.0.0.1`, and `file://` URLs are automatically excluded.
- `events`: Proposed 3-day Kerala Hindu celebration sequence (`11 September: Mehendi & family gathering`, `12 September: Wedding eve & blessings`, `13 September: Wedding ceremony & sadya`). Optional `time` and `location` strings render only when populated.
- `photos`: Nine couple portraits (four featured previews + five additional photos shown via `"View full gallery"`).

## Media and music

- Hero video: `public/assets/wedding-hero.mp4` (`10s`, muted, looping, faststart) with `public/assets/wedding-hero.webp` poster in a full-viewport (`100svh`) frame and responsive `object-position`.
- Background audio: `public/assets/thudakam-mangalyam.mp3` triggered from the `"Open invitation"` click when permitted by browser policy and controllable from the header music toggle.
- Typography: Self-hosted `.woff2` subsets for `Cormorant Garamond`, `DM Sans`, and `Noto Sans Malayalam` bundled via `src/fonts.css` and `src/fonts/` with `font-display: swap`.

## Details awaiting client confirmation

- Confirmed muhurtham and exact event clock times for the proposed 11–13 September sequence (`events[].time`, `wedding.targetIso`).
- Full venue street address and exact Google Maps place/pin (`wedding.venueAddress`, `wedding.venueMapUrl`, `wedding.venueEmbedUrl`).
- Deployed public website URL (`wedding.publicUrl`) for WhatsApp invitation sharing.
- Client sign-off on the generated varied-outfit couple portraits and final photographs.

## Validation

Pre-commit checks are `npm run format:check` and `npm run build` inside `invitation/`.
