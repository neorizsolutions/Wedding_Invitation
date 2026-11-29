// Central editable configuration for the wedding invitation.
// Proposed dates/sequences awaiting client confirmation are noted in comments below
// and documented in README.md; keep public UI free of placeholder labels.

export const opening = {
  label: 'You’re invited',
  groom: 'Jithin Krishna',
  bride: 'Soumya Raveendran',
  subtitle: 'To celebrate our wedding',
  cta: 'Open invitation',
};

export const wedding = {
  groom: 'Jithin Krishna',
  bride: 'Soumya Raveendran',
  shortNames: 'Jithin & Soumya',
  date: '13 September 2026',
  weekdayDate: 'Sunday, 13 September 2026',
  // Explicit ISO timestamp in Asia/Kolkata (+05:30).
  // Uses midnight IST fallback because exact muhurtham time is awaiting confirmation.
  targetIso: '2026-09-13T00:00:00+05:30',
  hasExactTime: false,
  venue: 'Prasannalakshmi Kalyana Mandapam',
  // Leave venueAddress empty until the full postal address and exact Maps pin are confirmed.
  venueAddress: '',
  venueMapUrl:
    'https://www.google.com/maps/search/?api=1&query=Prasannalakshmi%20Kalyana%20Mandapam',
  venueEmbedUrl:
    'https://maps.google.com/maps?q=Prasannalakshmi%20Kalyana%20Mandapam&output=embed',
  // Configure the deployed HTTPS website URL here when live (never localhost or 127.0.0.1).
  publicUrl: '',
  audioSrc: '/assets/thudakam-mangalyam.mp3',
  heroVideoSrc: '/assets/wedding-hero.mp4',
  heroPosterSrc: '/assets/wedding-hero.webp',
  closingImageSrc: '/assets/couple-walk.webp',
  rsvpPhone: '917736361739',
  rsvpPhoneDisplay: '+91 7736361739',
  shareMessage:
    'With love, we invite you to celebrate the wedding of Jithin Krishna & Soumya Raveendran on Sunday, 13 September 2026, at Prasannalakshmi Kalyana Mandapam. Your presence and blessings would mean so much to us.',
};

export const invitationCopy = {
  heading: 'With love, we invite you',
  body: 'Together with our families, we invite you to celebrate our wedding and the beginning of our life together. Please join us for the traditions, the laughter, and a day shared with the people we love.',
  malayalam: 'ഞങ്ങളുടെ വിവാഹത്തിന് നിങ്ങളും വരണം.',
  signature: 'With love, Jithin & Soumya',
  image: {
    src: '/assets/couple-bench.webp',
    alt: 'Jithin and Soumya seated together on a traditional Kerala veranda',
    width: 1536,
    height: 1024,
  },
};

// Proposed 3-day Kerala Hindu celebration sequence for client presentation.
// Add confirmed `time` and `location` strings below when finalized; unconfigured fields stay hidden.
export const events = [
  {
    id: 'mehendi',
    date: '11 September 2026',
    dayLabel: 'Friday, 11 September',
    malayalam: 'മെഹന്ദി',
    title: 'Mehendi & family gathering',
    image: 'event-mehendi.webp',
    width: 1280,
    height: 714,
    alt: 'Traditional Kerala Mehendi courtyard setting with henna cones in a brass uruli, marigold garlands, and betel leaves',
    description:
      'An intimate afternoon of fresh henna, music, and warm conversation as both families gather to begin the wedding celebrations.',
    time: '',
    location: '',
  },
  {
    id: 'eve',
    date: '12 September 2026',
    dayLabel: 'Saturday, 12 September',
    malayalam: 'സായാഹ്ന സമ്മേളനം',
    title: 'Wedding eve & blessings',
    image: 'mandapam.webp',
    width: 1672,
    height: 941,
    alt: 'Traditional Kerala courtyard illuminated at dusk with brass nilavilakku lamps and floral garlands',
    description:
      'An evening lit by brass nilavilakku lamps, filled with elders’ blessings, music, and quiet joy before the wedding morning.',
    time: '',
    location: '',
  },
  {
    id: 'wedding',
    date: '13 September 2026',
    dayLabel: 'Sunday, 13 September',
    malayalam: 'വിവാഹവും സദ്യയും',
    title: 'Wedding ceremony & sadya',
    image: 'rituals.webp',
    width: 1536,
    height: 1024,
    alt: 'Kasavu silk saree with traditional gold ornament, jasmine strands, hibiscus, and brass lamp',
    description:
      'Join us for the traditional Kerala wedding ceremony and thalikettu, followed by a celebratory vegetarian sadya served on a banana leaf.',
    time: '',
    location: 'Prasannalakshmi Kalyana Mandapam',
  },
];

// First 4 entries appear in the main gallery preview; "View full gallery" reveals all photographs.
export const photos = [
  {
    src: 'gallery-casual.webp',
    width: 896,
    height: 1200,
    caption: 'A quiet morning walk',
    alt: 'Jithin in a sage linen shirt and trousers and Soumya in a pastel cotton salwar kameez along a Kerala palm pathway',
    framing: 'couple portrait',
  },
  {
    src: 'gallery-mehendi.webp',
    width: 896,
    height: 1200,
    caption: 'Laughter at the Mehendi',
    alt: 'Soumya in a mustard and deep green outfit showing henna on her palms while Jithin smiles beside her in an ivory and olive kurta',
    framing: 'candid interaction',
  },
  {
    src: 'gallery-eve-bride.webp',
    width: 896,
    height: 1200,
    caption: 'Soumya on wedding eve',
    alt: 'Individual portrait of Soumya in a deep maroon and gold Kanchipuram silk saree beside lit brass nilavilakku lamps',
    framing: 'individual bride',
  },
  {
    src: 'gallery-eve-groom.webp',
    width: 896,
    height: 1200,
    caption: 'Jithin on wedding eve',
    alt: 'Individual portrait of Jithin in an olive-bronze silk shirt and kasavu mundu beside carved teak pillars',
    framing: 'individual groom',
  },
  {
    src: 'gallery-reception.webp',
    width: 896,
    height: 1200,
    caption: 'Under the evening lanterns',
    alt: 'Jithin in a tailored dark suit and Soumya in a peacock-teal silk saree in a lantern-lit courtyard',
    framing: 'reception couple portrait',
  },
  {
    src: 'couple.webp',
    width: 1024,
    height: 1536,
    caption: 'In traditional Kerala attire',
    alt: 'Jithin and Soumya standing together in traditional cream and gold kasavu attire inside a Kerala courtyard',
    framing: 'couple portrait',
  },
  {
    src: 'couple-bench.webp',
    width: 1536,
    height: 1024,
    caption: 'An afternoon on the veranda',
    alt: 'The couple laughing together on an antique wooden bench on a Kerala veranda',
    framing: 'candid interaction',
  },
  {
    src: 'couple-walk.webp',
    width: 1024,
    height: 1536,
    caption: 'Walking into a new chapter',
    alt: 'Jithin and Soumya walking hand in hand along a green laterite-walled Kerala lane',
    framing: 'couple portrait',
  },
  {
    src: 'couple-door.webp',
    width: 1536,
    height: 1024,
    caption: 'Beside the carved doorway',
    alt: 'The couple smiling warmly beside an antique carved wooden doorway',
    framing: 'couple portrait',
  },
];

export const rsvpConfig = {
  heading: 'Confirm your presence',
  subtitle: 'We’d love to celebrate with you.',
  note: 'Selecting either option opens WhatsApp so you can review and send your message directly.',
};

export const closingCopy = {
  heading: 'Thank you for being part of our special day.',
  names: 'Jithin & Soumya',
  note: 'We look forward to celebrating with you.',
};
