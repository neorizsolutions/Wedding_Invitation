import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { wedding } from '../content.js';
import { buildCalendarIcs, getCountdownParts, padTwo } from '../utils.js';

function CountdownUnit({ value, label }) {
  const reduced = useReducedMotion();
  const formatted = padTwo(value);

  return (
    <div className="countdown-unit">
      <div className="countdown-value-wrap">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            className="countdown-value"
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

export default function Countdown({
  Reveal,
  targetIso = wedding.targetIso,
  nowOverrideMs = null,
}) {
  const [parts, setParts] = useState(() =>
    getCountdownParts(targetIso, nowOverrideMs ?? Date.now()),
  );

  useEffect(() => {
    if (nowOverrideMs !== null) {
      setParts(getCountdownParts(targetIso, nowOverrideMs));
      return undefined;
    }

    const initial = getCountdownParts(targetIso);
    setParts(initial);
    if (initial.expired) return undefined;

    const timer = setInterval(() => {
      const next = getCountdownParts(targetIso);
      setParts(next);
      if (next.expired) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, [targetIso, nowOverrideMs]);

  function downloadCalendar() {
    const ics = buildCalendarIcs({
      groom: wedding.groom,
      bride: wedding.bride,
      venue: wedding.venue,
    });
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jithin-Soumya-Wedding.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  return (
    <section className="date-section" aria-labelledby="date-heading">
      <Reveal className="date-grid">
        <div className="date-lockup-col">
          <h2 id="date-heading" className="big-date">
            <span className="big-day">13</span>
            <span className="big-month">
              September <strong>2026</strong>
              <small>Sunday</small>
            </span>
          </h2>
          <p className="date-note">
            Sunday, 13 September 2026. We hope you can join us.
          </p>
          <button type="button" className="button" onClick={downloadCalendar}>
            Add to your calendar ＋
          </button>
        </div>

        <div className="countdown-panel">
          <div className="countdown-grid" aria-hidden="true">
            <CountdownUnit value={parts.days} label="Days" />
            <CountdownUnit value={parts.hours} label="Hours" />
            <CountdownUnit value={parts.minutes} label="Minutes" />
            <CountdownUnit value={parts.seconds} label="Seconds" />
          </div>
          <p className="countdown-status">
            {parts.expired
              ? 'The celebration has begun'
              : 'Counting down to the wedding day'}
          </p>
          <p className="sr-only">
            {parts.expired
              ? 'The celebration has begun for 13 September 2026.'
              : `${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes remaining until ${wedding.date}.`}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
