export function getCountdownParts(targetIso, nowMs = Date.now()) {
  const targetMs = Date.parse(targetIso);
  if (!Number.isFinite(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, expired: false };
}

export function padTwo(value) {
  return String(Math.max(0, value)).padStart(2, '0');
}

export function buildRsvpWhatsAppUrl({
  phone,
  groom,
  bride,
  date,
  attending,
  name = '',
  message = '',
}) {
  const cleanPhone = String(phone || '').replace(/[^\d]/g, '');
  const trimmedName = name.trim();
  const trimmedNote = message.trim();

  const lines = [
    `Hello ${groom} & ${bride},`,
    attending
      ? `Yes, I’ll be there to celebrate your wedding on ${date}.`
      : `Sorry, I can’t make it to your wedding on ${date}. Sending my warmest wishes to you both.`,
  ];

  if (trimmedName) lines.push(`Name: ${trimmedName}`);
  if (trimmedNote) lines.push(`Message: ${trimmedNote}`);

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n\n'))}`;
}

export function isSafePublicUrl(rawUrl) {
  const value = String(rawUrl || '').trim();
  if (!value) return false;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '[::1]' ||
      host.endsWith('.local')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function buildShareWhatsAppUrl({ message, publicUrl }) {
  const body = isSafePublicUrl(publicUrl)
    ? `${message}\n\n${publicUrl.trim()}`
    : message;
  return `https://wa.me/?text=${encodeURIComponent(body)}`;
}

export function buildCalendarIcs({ groom, bride, venue }) {
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jithin and Soumya//Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:jithin-soumya-20260913@invitation',
    'DTSTAMP:' + stamp,
    'DTSTART;VALUE=DATE:20260913',
    'DTEND;VALUE=DATE:20260914',
    `SUMMARY:${groom} & ${bride} Wedding`,
    `LOCATION:${venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
