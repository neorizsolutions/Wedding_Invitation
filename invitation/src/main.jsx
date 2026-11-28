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
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
function Music() {
  const input = useRef(),
    audio = useRef(),
    blob = useRef();
  const [source, setSource] = useState(wedding.audioSrc),
    [playing, setPlaying] = useState(false),
    [status, setStatus] = useState('');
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
      setStatus('Please choos an audio file.');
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
          if (blob.current)
            audio.current
              .play()
              .then(() => setPlaying(true))
              .catch(() => setPlaying(false));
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
  const video = useRef(),
    [playing, setPlaying] = useState(false),
    reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) video.current?.pause();
    else video.current?.play().catch(() => { });
  }, [reduced]);
  return (
    <section className="hero" id="home">
      <Reveal className="hero-topline">
        <span>WE’RE GETTING MARRIED</span>
        <span>13 SEPTEMBER 2026</span>
      </Reveal>
      <motion.div
        className="film-frame"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <video
          ref={video}
          muted
          loop
          playsInline
          autoPlay={!reduced}
          preload="metadata"
          poster="/assets/wedding-hero.webp"
          aria-label="Jithin and Soumya save the date film"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/assets/wedding-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-film-overlay">
          <span className="hero-film-label">SAVE THE DATE</span>
          <p className="hero-film-names">
            Jithin <span>&</span> Soumya
          </p>
          <span className="hero-film-date">13 SEPTEMBER 2026 · KERALA</span>
        </div>
        {!reduced && (
          <Suspense fallback={null}>
            <PetalScene />
          </Suspense>
        )}
        <button
          className="video-control"
          onClick={() =>
            video.current.paused
              ? video.current.play().catch(() => { })
              : video.current.pause()
          }
          aria-label={
            playing ? 'Pause save the date film' : 'Play save the date film'
          }
        >
          {playing ? 'Ⅱ Pause film' : '▷ Play film'}
        </button>
      </motion.div>
      <div className="hero-bottom">
        <h1>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="title-line"
          >
            Jithin Krishna
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="title-line serif"
          >
            & Soumya Raveendran
          </motion.span>
        </h1>
        <Reveal delay={0.2}>
          <p>
            We’re starting a new chapter.
            <br />
            We’d love you to be there.
          </p>
          <a className="text-link" href="#celebrations">
            The wedding details ↓
          </a>
        </Reveal>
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
    <section className="date-section">
      <Reveal>
        <span className="eyebrow">KEEP THE DAY FREE</span>
        <div className="big-date">
          <span>13</span>
          <div>
            SEPTEMBER<strong>2026</strong>
            <small>SUNDAY</small>
          </div>
        </div>
        <p>Sunday, 13 September. We hope you can make it.</p>
        <button className="button outline" onClick={download}>
          Add to your calendar ＋
        </button>
      </Reveal>
    </section>
  );
}
function Events() {
  const [filter, setFilter] = useState('all'),
    [expanded, setExpanded] = useState(null);
  return (
    <section className="celebrations section" id="celebrations">
      <Reveal className="section-heading">
        <span className="eyebrow">SUNDAY, 13 SEPTEMBER</span>
        <h2>The wedding day.</h2>
        <p>A few traditions, our favourite people, and lunch together.</p>
      </Reveal>
      <div className="event-tabs" role="group" aria-label="Filter celebrations">
        {[
          ['all', 'All celebrations'],
          ['ceremony', 'The ceremony'],
          ['feast', 'The feast'],
        ].map(([id, text]) => (
          <button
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
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div className="event-image">
                  <img
                    src={'/assets/' + e.image}
                    alt={e.title}
                    loading="lazy"
                  />
                  <span className="event-tag">{e.label}</span>
                </div>
                <div className="event-body">
                  <span className="event-ml" lang="ml">
                    {e.malayalam}
                  </span>
                  <h3>{e.title}</h3>
                  <p>{e.description}</p>
                  <button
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
                  <div className="event-meta">
                    <span>13 SEP 2026</span>
                    <span>{e.meta}</span>
                  </div>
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
        if (e.key === 'ArrowLeft')
          setIndex((index + photos.length - 1) % photos.length);
      }}
    >
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close gallery"
      >
        ×
      </button>
      <button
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
  const [index, setIndex] = useState(null),
    trigger = useRef();
  return (
    <section className="gallery section" id="gallery">
      <Reveal className="gallery-heading">
        <div>
          <span className="eyebrow">THE PHOTO ALBUM</span>
          <h2>A little of us.</h2>
        </div>
        <p>
          Some quiet moments.
          <br />
          Some very happy ones.
        </p>
      </Reveal>
      <div className="couple-gallery">
        {photos.map((p, i) => (
          <Reveal
            key={p.src}
            className={'photo-block photo-' + i}
            delay={(i % 2) * 0.1}
          >
            <button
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
            <div className="photo-description">
              <span>{p.caption}</span>
              <span>0{i + 1}</span>
            </div>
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
  const [attending, setAttending] = useState('yes'),
    [response, setResponse] = useState(''),
    [status, setStatus] = useState('');
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget),
      name = String(data.get('name')).trim();
    if (!name) {
      e.currentTarget.elements.name.focus();
      return;
    }
    const count = data.get('guests'),
      note = String(data.get('message')).trim();
    setResponse(
      `Dear Jithin & Soumya,\n\n${attending === 'yes' ? `I would love to attend your wedding on 13 September 2026. ${count === '1' ? 'I will be attending.' : `We will be ${count} guests, including me.`}` : 'I am sorry I cannot attend. Sending you both love and blessings.'}${note ? '\n\n' + note : ''}\n\nWith love,\n${name}`,
    );
    setStatus('Your message is ready to share with the couple.');
  }
  return (
    <section className="rsvp section" id="rsvp">
      <Reveal className="rsvp-copy">
        <span className="eyebrow">LET US KNOW</span>
        <h2>Will you be there?</h2>
        <p>Leave your name and a little note for us.</p>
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
  const [menu, setMenu] = useState(false),
    [shareStatus, setShareStatus] = useState('');
  const { scrollYProgress } = useScroll(),
    progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const old = document.body.style.overflow;
    if (menu) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = old;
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
      if (e.name !== 'AbortError')
        setShareStatus('Copy the page address to share this invitation.');
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress react-progress"
        style={{ scaleX: progress }}
      />
      <header>
        <a className="brand" href="#home">
          jithin & soumya.
        </a>
        <nav aria-label="Main navigation">
          {[
            ['invitation', 'Our invitation'],
            ['celebrations', 'The celebrations'],
            ['gallery', 'The moments'],
            ['venue', 'The venue'],
          ].map(([id, text]) => (
            <a key={id} href={'#' + id}>
              {text}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <Music />
          <button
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
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setMenu(false);
            }}
          >
            <span className="eyebrow">JITHIN & SOUMYA</span>
            {[
              ['invitation', 'Our invitation'],
              ['celebrations', 'The celebrations'],
              ['gallery', 'The moments'],
              ['venue', 'The venue'],
              ['rsvp', 'Your presence'],
            ].map(([id, text], i) => (
              <motion.a
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                href={'#' + id}
                key={id}
                onClick={() => setMenu(false)}
              >
                {text}
              </motion.a>
            ))}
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
                alt="The couple seated together, laughing on a Kerala veranda"
                loading="lazy"
              />
            </div>
            <p className="photo-caption" lang="ml">
              ഒത്തിരി സ്നേഹത്തോടെ.
            </p>
          </Reveal>
          <Reveal className="invitation-copy" delay={0.1}>
            <span className="eyebrow">A NOTE FROM US</span>
            <h2>
              It wouldn’t be the same
              <br />
              without you.
            </h2>
            <p>
              We’re getting married on Sunday, 13 September 2026, at
              Prasannalakshmi Kalyana Mandapam.
            </p>
            <p>
              Please join us and our families for the wedding, a good sadya, and
              a day together.
            </p>
            <p className="ml" lang="ml">
              ഞങ്ങളുടെ വിവാഹത്തിന് നിങ്ങളും വരണം.
            </p>
            <div className="couple-signature">
              With love,
              <br />
              Jithin & Soumya
            </div>
          </Reveal>
        </section>
        <Calendar />
        <Events />
        <section className="quote-section">
          <Reveal>
            <p className="ml" lang="ml">
              ഒരു പുതിയ തുടക്കം.
              <br />
              ഒത്തിരി സ്നേഹത്തോടെ.
            </p>
            <span>JITHIN & SOUMYA · 13 SEPTEMBER 2026</span>
          </Reveal>
        </section>
        <Gallery />
        <section className="venue-section" id="venue">
          <div className="venue-picture">
            <img
              src="/assets/couple-walk.webp"
              alt="The couple walking together in Kerala"
              loading="lazy"
            />
            <div className="venue-picture-label">SEE YOU AT THE WEDDING</div>
          </div>
          <Reveal className="venue-content">
            <span className="eyebrow">THE VENUE</span>
            <h2>See you here.</h2>
            <div className="venue-name">
              <span>⌖</span>
              <h3>
                Prasannalakshmi
                <br />
                Kalyana Mandapam
              </h3>
            </div>
            <p>Join us on Sunday, 13 September 2026.</p>
            <div className="venue-date">
              <span>THE WEDDING DAY</span>
              <strong>Sunday, 13 September 2026</strong>
            </div>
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
            <span className="eyebrow">13 SEPTEMBER 2026</span>
            <h2>See you at the wedding.</h2>
            <p>With love, Jithin & Soumya.</p>
            <button className="button" onClick={share}>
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
          jithin & soumya.
        </a>
        <span>Jithin Krishna & Soumya Raveendran</span>
        <a href="#home">Back to the beginning ↑</a>
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById('root')).render(<App />);
