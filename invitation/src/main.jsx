import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import './style.css';
const PetalScene = lazy(() => import('./PetalScene.jsx'));
import { wedding, photos, events } from './content.js';

function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const reduced = useReducedMotion();
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

function Music() {
  const input = useRef();
  const audio = useRef();
  const blob = useRef();
  const [source, setSource] = useState(wedding.audioSrc);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(
    () => () => {
      if (blob.current) URL.revokeObjectURL(blob.current);
    },
    [],
  );

  async function toggle() {
    if (!source) {
      input.current.click();
      return;
    }
    try {
      if (audio.current.paused) {
        await audio.current.play();
        setPlaying(true);
      } else {
        audio.current.pause();
        setPlaying(false);
      }
    } catch {
      setStatus('Please choose an audio file.');
      input.current.click();
    }
  }

  function choose(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('audio/')) {
      setStatus('Please choose an audio file.');
      return;
    }
    if (blob.current) URL.revokeObjectURL(blob.current);
    blob.current = URL.createObjectURL(file);
    setSource(blob.current);
    setStatus('');
  }

  return (
    <div className="music-control">
      <button
        type="button"
        className={'music-button ' + (playing ? 'playing' : '')}
        onClick={toggle}
        aria-label={
          !source
            ? 'Choose an audio file'
            : playing
              ? 'Pause music'
              : 'Play music'
        }
        title={
          !source
            ? 'Choose an audio file'
            : playing
              ? 'Pause music'
              : 'Play music'
        }
      >
        <span className="sound-bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="music-label">{playing ? 'Pause music' : 'Music'}</span>
      </button>
      <input
        hidden
        ref={input}
        type="file"
        accept="audio/*"
        aria-label="Choose wedding audio"
        onChange={choose}
      />
      <audio
        ref={audio}
        src={source || undefined}
        loop
        onCanPlay={() => {
          if (blob.current) {
            audio.current
              .play()
              .then(() => setPlaying(true))
              .catch(() => setPlaying(false));
          }
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setStatus('This audio file could not be played.')}
      />
      <span className="sr-only" role="status">
        {status}
      </span>
    </div>
  );
}

function Hero() {
  const video = useRef();
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) video.current?.pause();
    else video.current?.play().catch(() => {});
  }, [reduced]);

  return (
    <section className="hero" id="home">
      <div className="hero-stage">
        <video
          ref={video}
          muted
          loop
          playsInline
          autoPlay={!reduced}
          preload="metadata"
          poster="/assets/wedding-hero.webp"
          aria-label="Jithin Krishna and Soumya Raveendran wedding film"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/assets/wedding-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim" aria-hidden="true" />
        {!reduced && (
          <Suspense fallback={null}>
            <PetalScene />
          </Suspense>
        )}
        <motion.div
          className="hero-overlay"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="hero-names">
            <span className="name-group">{wedding.groom}</span>{' '}
            <span className="name-group">
              <span className="name-amp">&amp;</span> {wedding.bride}
            </span>
          </h1>
          <p className="hero-date">{wedding.date}</p>
        </motion.div>
        <button
          type="button"
          className="video-control"
          onClick={() =>
            video.current.paused
              ? video.current.play().catch(() => {})
              : video.current.pause()
          }
          aria-label={playing ? 'Pause wedding film' : 'Play wedding film'}
        >
          {playing ? 'Ⅱ Pause' : '▷ Play'}
        </button>
      </div>
    </section>
  );
}

function Calendar() {
  function download() {
    const stamp = new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '');
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Jithin and Soumya//Wedding//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:jithin-soumya-20260913@invitation',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:20260913',
      'DTEND;VALUE=DATE:20260914',
      'SUMMARY:Jithin Krishna & Soumya Raveendran Wedding',
      'LOCATION:Prasannalakshmi Kalyana Mandapam',
      'END:VEVENT',
      'END:VCALENDAR',
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join('\r\n')], { type: 'text/calendar' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jithin-Soumya-Wedding.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  return (
    <section className="date-section" aria-labelledby="date-heading">
      <Reveal>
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
        <button type="button" className="button" onClick={download}>
          Add to your calendar ＋
        </button>
      </Reveal>
    </section>
  );
}

function Events() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="celebrations section" id="celebrations">
      <Reveal className="section-heading">
        <h2>The wedding day</h2>
        <p>
          Join us on Sunday, 13 September 2026 for the ceremonies and sadya.
        </p>
      </Reveal>
      <div className="event-tabs" role="group" aria-label="Filter celebrations">
        {[
          ['all', 'All celebrations'],
          ['ceremony', 'The ceremony'],
          ['feast', 'The feast'],
        ].map(([id, text]) => (
          <button
            type="button"
            key={id}
            className={filter === id ? 'active' : ''}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {text}
            {filter === id && (
              <motion.span className="tab-underline" layoutId="event-tab" />
            )}
          </button>
        ))}
      </div>
      <div className="events-grid">
        <AnimatePresence mode="popLayout">
          {events
            .filter((e) => filter === 'all' || e.type === filter)
            .map((e, i) => (
              <motion.article
                className="event-card"
                key={e.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <div className="event-image">
                  <img
                    src={'/assets/' + e.image}
                    alt={e.title}
                    loading="lazy"
                  />
                </div>
                <div className="event-body">
                  <span className="event-ml" lang="ml">
                    {e.malayalam}
                  </span>
                  <h3>{e.title}</h3>
                  <p>{e.description}</p>
                  <button
                    type="button"
                    className="event-expand"
                    aria-expanded={expanded === e.id}
                    aria-controls={'detail-' + e.id}
                    onClick={() => setExpanded(expanded === e.id ? null : e.id)}
                  >
                    More details{' '}
                    <motion.span
                      animate={{ rotate: expanded === e.id ? 45 : 0 }}
                    >
                      ＋
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded === e.id && (
                      <motion.div
                        id={'detail-' + e.id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="event-detail"
                      >
                        <p>{e.detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Lightbox({ index, setIndex, onClose }) {
  const dialog = useRef();

  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      el.close();
    };
  }, []);

  const p = photos[index];

  return (
    <dialog
      id="lightbox"
      ref={dialog}
      aria-label="Couple photo gallery"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') setIndex((index + 1) % photos.length);
        if (e.key === 'ArrowLeft') {
          setIndex((index + photos.length - 1) % photos.length);
        }
      }}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close gallery"
      >
        ×
      </button>
      <button
        type="button"
        className="lightbox-prev"
        onClick={() => setIndex((index + photos.length - 1) % photos.length)}
        aria-label="Previous image"
      >
        ‹
      </button>
      <figure>
        <AnimatePresence mode="wait">
          <motion.img
            key={p.src}
            src={'/assets/' + p.src}
            alt={p.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        </AnimatePresence>
        <figcaption>
          {p.caption}{' '}
          <small>
            {index + 1} / {photos.length}
          </small>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-next"
        onClick={() => setIndex((index + 1) % photos.length)}
        aria-label="Next image"
      >
        ›
      </button>
    </dialog>
  );
}

function Gallery() {
  const [index, setIndex] = useState(null);
  const trigger = useRef();

  return (
    <section className="gallery section" id="gallery">
      <Reveal className="section-heading">
        <h2>Moments together</h2>
      </Reveal>
      <div className="couple-gallery">
        {photos.map((p, i) => (
          <Reveal
            key={p.src}
            className={'photo-block photo-' + i}
            delay={(i % 2) * 0.08}
          >
            <button
              type="button"
              className="couple-photo"
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setIndex(i);
              }}
              aria-label={'Open photo: ' + p.caption}
            >
              <img src={'/assets/' + p.src} alt={p.alt} loading="lazy" />
              <span className="photo-open" aria-hidden="true">
                ＋
              </span>
            </button>
            <p className="photo-description">{p.caption}</p>
          </Reveal>
        ))}
      </div>
      {index !== null && (
        <Lightbox
          index={index}
          setIndex={setIndex}
          onClose={() => {
            setIndex(null);
            trigger.current?.focus();
          }}
        />
      )}
    </section>
  );
}

function RSVP() {
  const [attending, setAttending] = useState('yes');
  const [response, setResponse] = useState('');
  const [status, setStatus] = useState('');

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name')).trim();
    if (!name) {
      e.currentTarget.elements.name.focus();
      return;
    }
    const count = data.get('guests');
    const note = String(data.get('message')).trim();
    setResponse(
      `Dear Jithin & Soumya,\n\n${
        attending === 'yes'
          ? `I would love to attend your wedding on 13 September 2026. ${
              count === '1'
                ? 'I will be attending.'
                : `We will be ${count} guests, including me.`
            }`
          : 'I am sorry I cannot attend. Sending you both love and blessings.'
      }${note ? '\n\n' + note : ''}\n\nWith love,\n${name}`,
    );
    setStatus('Your message is ready to share with the couple.');
  }

  return (
    <section className="rsvp section" id="rsvp">
      <Reveal className="rsvp-copy">
        <h2>Will you be there?</h2>
        <p>Leave your name and a note for us.</p>
        <p className="ml" lang="ml">
          നിങ്ങളും കൂടെയുണ്ടാകണം.
        </p>
      </Reveal>
      <Reveal>
        <form className="rsvp-form" onSubmit={submit}>
          <label htmlFor="guest-name">Your name</label>
          <input
            id="guest-name"
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            placeholder="Your name"
          />
          <fieldset>
            <legend>Will you be celebrating with us?</legend>
            {[
              ['yes', 'I’ll be there'],
              ['no', 'Sorry, I can’t make it'],
            ].map(([value, label]) => (
              <label className="radio-option" key={value}>
                <input
                  type="radio"
                  name="attendance"
                  value={value}
                  checked={attending === value}
                  onChange={() => {
                    setAttending(value);
                    setResponse('');
                  }}
                />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
          {attending === 'yes' && (
            <div id="guest-count-wrap">
              <label htmlFor="guest-count">
                Number of guests, including you
              </label>
              <select name="guests" id="guest-count">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? 'Just me' : n + ' guests'}
                  </option>
                ))}
              </select>
            </div>
          )}
          <label htmlFor="guest-message">
            Your message <span>(optional)</span>
          </label>
          <textarea
            name="message"
            id="guest-message"
            rows={2}
            maxLength={500}
            placeholder="Write a message…"
          />
          <button className="button gold" type="submit">
            Prepare my response
          </button>
          <p className="form-note">Create a message to send to the couple.</p>
          <AnimatePresence>
            {response && (
              <motion.div
                id="response-panel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p id="response-text">{response}</p>
                <button
                  type="button"
                  className="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(response);
                      setStatus(
                        'Copied. You can send your message to the couple.',
                      );
                    } catch {
                      setStatus('Select and copy your message above.');
                    }
                  }}
                >
                  Copy response
                </button>
                <span id="response-status" role="status">
                  {status}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </Reveal>
    </section>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const old = document.body.style.overflow;
    if (menu) document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenu(false);
    };
    if (menu) window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  async function share() {
    const data = {
      title: 'Jithin & Soumya — The Wedding',
      text: 'Join us for our wedding on 13 September 2026 at Prasannalakshmi Kalyana Mandapam.',
      url: location.href.split('#')[0],
    };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.text + '\n' + data.url);
        setShareStatus('Invitation copied.');
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        setShareStatus('Copy the page address to share this invitation.');
      }
    }
  }

  const navItems = [
    ['invitation', 'Invitation'],
    ['celebrations', 'Celebrations'],
    ['gallery', 'Moments'],
    ['venue', 'Venue'],
    ['rsvp', 'RSVP'],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress react-progress"
        style={{ scaleX: progress }}
      />
      <header className={scrolled || menu ? 'scrolled' : ''}>
        <a className="brand" href="#home" onClick={() => setMenu(false)}>
          jithin &amp; soumya.
        </a>
        <nav aria-label="Main navigation">
          {navItems.map(([id, text]) => (
            <a key={id} href={'#' + id}>
              {text}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <Music />
          <button
            type="button"
            className="menu-button"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <motion.span animate={{ rotate: menu ? 45 : 0, y: menu ? 4 : 0 }} />
            <motion.span
              animate={{ rotate: menu ? -45 : 0, y: menu ? -4 : 0 }}
            />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.div
            className="mobile-menu react-menu"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setMenu(false);
            }}
          >
            <nav aria-label="Mobile sections">
              {navItems.map(([id, text], i) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  href={'#' + id}
                  key={id}
                  onClick={() => setMenu(false)}
                >
                  {text}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <main>
        <Hero />
        <section className="invitation section" id="invitation">
          <Reveal className="invitation-photo">
            <div className="portrait-border">
              <img
                src="/assets/couple-bench.webp"
                alt="Jithin and Soumya seated together on a Kerala veranda"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal className="invitation-copy" delay={0.08}>
            <h2>It wouldn’t be the same without you</h2>
            <p>
              We’re getting married on Sunday, 13 September 2026 at{' '}
              {wedding.venue}.
            </p>
            <p>
              Please join us and our families for the wedding ceremony, a sadya,
              and a day spent together.
            </p>
            <p className="ml" lang="ml">
              ഞങ്ങളുടെ വിവാഹത്തിന് നിങ്ങളും വരണം.
            </p>
            <p className="couple-signature">With love, Jithin &amp; Soumya</p>
          </Reveal>
        </section>
        <Calendar />
        <Events />
        <section className="quote-section" aria-label="Malayalam blessing">
          <Reveal>
            <p className="ml" lang="ml">
              ഒരു പുതിയ തുടക്കം.
              <br />
              ഒത്തിരി സ്നേഹത്തോടെ.
            </p>
          </Reveal>
        </section>
        <Gallery />
        <section className="venue-section" id="venue">
          <div className="venue-picture">
            <img
              src="/assets/couple-walk.webp"
              alt="Jithin and Soumya walking together in Kerala"
              loading="lazy"
            />
          </div>
          <Reveal className="venue-content">
            <h2>
              Prasannalakshmi
              <br />
              Kalyana Mandapam
            </h2>
            <p className="venue-date">Sunday, 13 September 2026</p>
            <a
              className="button gold"
              href="https://www.google.com/maps/search/?api=1&query=Prasannalakshmi%20Kalyana%20Mandapam"
              target="_blank"
              rel="noopener"
            >
              Find on Google Maps
            </a>
            <p className="small-note">
              Search for the mandapam on Google Maps.
            </p>
          </Reveal>
        </section>
        <RSVP />
        <section className="closing">
          <Reveal>
            <h2>See you at the wedding</h2>
            <p>With love, Jithin &amp; Soumya.</p>
            <button type="button" className="button" onClick={share}>
              Share this invitation
            </button>
            <p id="share-message" role="status">
              {shareStatus}
            </p>
          </Reveal>
        </section>
      </main>
      <footer>
        <a className="brand" href="#home">
          jithin &amp; soumya.
        </a>
        <span className="footer-names">
          <span className="name-group">{wedding.groom}</span>{' '}
          <span className="name-group">&amp; {wedding.bride}</span>
        </span>
        <a className="back-to-top" href="#home">
          Back to the beginning ↑
        </a>
      </footer>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);
