import React, { useState } from 'react';
import { rsvpConfig, wedding } from '../content.js';
import { buildRsvpWhatsAppUrl } from '../utils.js';

export default function RsvpSection({ Reveal }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const yesHref = buildRsvpWhatsAppUrl({
    phone: wedding.rsvpPhone,
    groom: wedding.groom,
    bride: wedding.bride,
    date: wedding.date,
    attending: true,
    name,
    message,
  });

  const noHref = buildRsvpWhatsAppUrl({
    phone: wedding.rsvpPhone,
    groom: wedding.groom,
    bride: wedding.bride,
    date: wedding.date,
    attending: false,
    name,
    message,
  });

  return (
    <section className="rsvp section" id="rsvp">
      <Reveal className="rsvp-shell">
        <div className="rsvp-copy">
          <h2>{rsvpConfig.heading}</h2>
          <p>{rsvpConfig.subtitle}</p>
          <p className="ml" lang="ml">
            നിങ്ങളും കൂടെയുണ്ടാകണം.
          </p>
        </div>

        <div className="rsvp-form">
          <div className="field-group">
            <label htmlFor="guest-name">
              Your name <span>(optional)</span>
            </label>
            <input
              id="guest-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          <div className="field-group">
            <label htmlFor="guest-message">
              Message <span>(optional)</span>
            </label>
            <textarea
              id="guest-message"
              name="message"
              rows={3}
              maxLength={400}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add a short note or wishes…"
            />
          </div>

          <div className="rsvp-buttons">
            <a
              className="button gold"
              href={yesHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Yes, I’ll be there
            </a>
            <a
              className="button"
              href={noHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sorry, I can’t make it
            </a>
          </div>

          <p className="form-note">{rsvpConfig.note}</p>
        </div>
      </Reveal>
    </section>
  );
}
