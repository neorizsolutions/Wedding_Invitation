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
- `public/assets/`: optimized photographs and save-the-date video.
- `.openai/hosting.json`: existing Sites project identity and static deployment configuration.

The calendar and invitation copy currently use 13 September 2026. Update their date text in `src/main.jsx` alongside the content configuration when changing the event date.

## Media and music

The couple portraits and editorial images are AI-generated. The hero uses the user-supplied 10-second video, bundled as `public/assets/wedding-hero.mp4` in a full-viewport (`100svh`) opening with responsive focal framing. Its original audio track has been removed without re-encoding the video. A subtle gradient and the couple's names and wedding date are rendered over the video, with a transparent header that transitions to a solid background on scroll. The separate music control plays the configured song. Image scaling and zoom effects are disabled.

Music uses a native audio element with looping and play/pause controls. The user-supplied Thudakam Mangalyam MP3 is bundled at `public/assets/thudakam-mangalyam.mp3` and configured in `src/content.js`. Guests click Music to start playback and click again to pause. No YouTube iframe or video popup is used. To replace the song, update `wedding.audioSrc` with the new asset URL.

Original source images and temporary local media tools are preserved on disk but excluded from Git. The application only requires the optimized assets in `public/assets/`.

## Details awaiting confirmation

- Muhurtham, family-specific ritual sequence, and sadya/reception times.
- Full venue address and exact Google Maps link; the current link searches by name.
- Final photographs and RSVP destination.

The calendar exports an all-day event. The RSVP form creates a copyable message; it does not send or store responses. No backend or secrets are required.

## Validation

Production build and formatting checks are the pre-commit checks. Browser checks covered React startup, the Three.js canvas, fixed photo transforms, the four-photo gallery, event filters/details, mobile navigation, RSVP message generation, and no horizontal overflow at 390px. The supplied song is connected to the native audio control.

Publication has not completed; no public deployment is claimed.
