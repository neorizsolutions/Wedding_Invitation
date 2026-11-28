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

## Editing

- `src/content.js`: couple names, wedding details, audio source, events, and gallery data.
- `src/main.jsx`: invitation components, calendar download, gallery, music controls, and guest response builder.
- `src/PetalScene.jsx`: lazy-loaded Three.js petals, suspended offscreen and disabled for reduced motion.
- `src/style.css`: responsive layout and animation styling.
- `public/assets/`: optimized photographs and save-the-date montage.
- `.openai/hosting.json`: existing Sites project identity and static deployment configuration.

The calendar and invitation copy currently use 13 September 2026. Update their date text in `src/main.jsx` alongside the content configuration when changing the event date.

## Media and music

The couple portraits and editorial images are AI-generated. The hero is a 16.4-second photo montage with fixed framing and crossfades, not live-action footage. Image scaling and zoom effects are disabled.

Music uses a native audio element with looping and play/pause controls. No YouTube iframe, video popup, or downloaded movie soundtrack is included. To configure the selected song, place an authorised audio file in `public/assets/` and set `wedding.audioSrc` in `src/content.js` to its URL. Until then, the music button opens a local audio-file picker. That file stays in browser memory and is not uploaded or persisted.

Original source images and temporary local media tools are preserved on disk but excluded from Git. The application only requires the optimized assets in `public/assets/`.

## Details awaiting confirmation

- Muhurtham, family-specific ritual sequence, and sadya/reception times.
- Full venue address and exact Google Maps link; the current link searches by name.
- Authorised song audio file, final photographs, and RSVP destination.

The calendar exports an all-day event. The RSVP form creates a copyable message; it does not send or store responses. No backend or secrets are required.

## Validation

Production build and formatting checks are the pre-commit checks. Browser checks covered React startup, the Three.js canvas, fixed photo transforms, the four-photo gallery, event filters/details, mobile navigation, RSVP message generation, and no horizontal overflow at 390px. Audio playback with the final song awaits its file.

Publication has not completed; no public deployment is claimed.
