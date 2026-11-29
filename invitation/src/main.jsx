import React, {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createRoot } from 'react-dom/client';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import './fonts.css';
import './style.css';
import { closingCopy, invitationCopy, wedding } from './content.js';
import { buildShareWhatsAppUrl } from './utils.js';
import Cover from './components/Cover.jsx';
import Countdown from './components/Countdown.jsx';
import TimelineEvents from './components/TimelineEvents.jsx';
import GallerySection from './components/GallerySection.jsx';
import VenueSection from './components/VenueSection.jsx';
import RsvpSection from './components/RsvpSection.jsx';

const PetalScene = lazy(() => import('./PetalScene.jsx'));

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

function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function Music({ audioRef, playing, setPlaying }) {
  const input = useRef();
  const blob = useRef();
  const [source, setSource] = useState(wedding.audioSrc);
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
      if (audioRef.current.paused) {
        await audioRef.current.play();
        setPlaying(true);
      } else {
        audioRef.current.pause();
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
        ref={audioRef}
        src={source || undefined}
        loop
        onCanPlay={() => {
          if (blob.current) {
            audioRef.current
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

function Hero({ coverStage, flourish }) {
  const video = useRef();
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const revealed = coverStage !== 'closed';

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
          poster={wedding.heroPosterSrc}
          aria-label={`${wedding.groom} and ${wedding.bride} wedding film`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={wedding.heroVideoSrc} type="video/mp4" />
        </video>
        <div className="hero-scrim" aria-hidden="true" />
        {!reduced && (
          <Suspense fallback={null}>
            <PetalScene flourish={flourish} />
          </Suspense>
        )}
        <motion.div
          className="hero-overlay"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={
            revealed
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: reduced ? 0 : 18 }
          }
          transition={{
            duration: 0.85,
            delay: revealed && !reduced ? 0.52 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <h1 className="hero-names">
            <span className="name-group">{wedding.groom}</span>{' '}
            <span className="name-group">
              <span className="name-amp">&amp;</span> {wedding.bride}
            </span>
          </h1>
          <motion.p
            className="hero-date"
            initial={reduced ? false : { opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0 }}
            transition={{
              duration: 0.7,
              delay: revealed && !reduced ? 0.82 : 0,
            }}
          >
            {wedding.date}
          </motion.p>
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

function App() {
  const [coverStage, setCoverStage] = useState('closed');
  const [flourish, setFlourish] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const audioRef = useRef();
  const pageRef = useRef();
  const mainRef = useRef();
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll while the invitation cover or mobile drawer is active.
  useEffect(() => {
    const lockScroll = coverStage !== 'open' || menu;
    document.body.style.overflow = lockScroll ? 'hidden' : '';

    if (pageRef.current) {
      if (coverStage === 'closed') pageRef.current.setAttribute('inert', '');
      else pageRef.current.removeAttribute('inert');
    }

    const onKey = (e) => {
      if (e.key === 'Escape' && menu) setMenu(false);
    };
    if (menu) window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [coverStage, menu]);

  const handleOpenInvitation = useCallback(() => {
    if (coverStage !== 'closed') return;
    setCoverStage('opening');
    setFlourish(true);

    if (audioRef.current && wedding.audioSrc) {
      audioRef.current
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    }
  }, [coverStage]);

  const handleCoverComplete = useCallback(() => {
    setCoverStage('open');
    requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const navItems = [
    ['invitation', 'Invitation'],
    ['celebrations', 'Celebrations'],
    ['gallery', 'Moments'],
    ['venue', 'Venue'],
    ['rsvp', 'RSVP'],
  ];

  const shareHref = buildShareWhatsAppUrl({
    message: wedding.shareMessage,
    publicUrl: wedding.publicUrl,
  });

  const isRevealed = coverStage !== 'closed';

  return (
    <MotionConfig reducedMotion="user">
      <Cover
        stage={coverStage}
        onOpen={handleOpenInvitation}
        onComplete={handleCoverComplete}
      />

      <div ref={pageRef} className="site-shell">
        <motion.div
          className="scroll-progress react-progress"
          style={{ scaleX: progress }}
        />

        <motion.header
          className={scrolled || menu ? 'scrolled' : ''}
          initial={reduced ? false : { opacity: 0, y: -12 }}
          animate={
            isRevealed
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: reduced ? 0 : -12 }
          }
          transition={{
            duration: 0.65,
            delay: isRevealed && !reduced ? 0.65 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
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
            <Music
              audioRef={audioRef}
              playing={musicPlaying}
              setPlaying={setMusicPlaying}
            />
            <button
              type="button"
              className="menu-button"
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <motion.span
                animate={{ rotate: menu ? 45 : 0, y: menu ? 4 : 0 }}
              />
              <motion.span
                animate={{ rotate: menu ? -45 : 0, y: menu ? -4 : 0 }}
              />
            </button>
          </div>
        </motion.header>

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
            >
              <nav aria-label="Mobile sections">
                {navItems.map(([id, text], i) => (
                  <motion.a
                    initial={reduced ? false : { opacity: 0, x: -10 }}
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

        <main id="main-content" ref={mainRef} tabIndex={-1}>
          <Hero coverStage={coverStage} flourish={flourish} />

          <section className="invitation section" id="invitation">
            <Reveal className="invitation-photo">
              <div className="portrait-border">
                <img
                  src={invitationCopy.image.src}
                  alt={invitationCopy.image.alt}
                  width={invitationCopy.image.width}
                  height={invitationCopy.image.height}
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal className="invitation-copy" delay={0.08}>
              <h2>{invitationCopy.heading}</h2>
              <p>{invitationCopy.body}</p>
              <p className="ml" lang="ml">
                {invitationCopy.malayalam}
              </p>
              <p className="couple-signature">{invitationCopy.signature}</p>
            </Reveal>
          </section>

          <Countdown Reveal={Reveal} />

          <TimelineEvents Reveal={Reveal} />

          <section className="quote-section" aria-label="Malayalam blessing">
            <Reveal>
              <p className="ml" lang="ml">
                ഒരു പുതിയ തുടക്കം.
                <br />
                ഒത്തിരി സ്നേഹത്തോടെ.
              </p>
            </Reveal>
          </section>

          <GallerySection Reveal={Reveal} />

          <VenueSection Reveal={Reveal} />

          <RsvpSection Reveal={Reveal} />

          <section className="closing">
            <img
              src={wedding.closingImageSrc}
              alt=""
              width={1024}
              height={1536}
              className="closing-bg"
              loading="lazy"
              aria-hidden="true"
            />
            <div className="closing-overlay" aria-hidden="true" />
            <Reveal className="closing-inner">
              <h2>{closingCopy.heading}</h2>
              <p className="closing-names">{closingCopy.names}</p>
              <p className="closing-note">{closingCopy.note}</p>
              <a
                className="button closing-share"
                href={shareHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>Send invitation on WhatsApp</span>
              </a>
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

        {coverStage === 'open' && (
          <a
            className="floating-whatsapp"
            href={shareHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send invitation on WhatsApp"
            title="Send invitation on WhatsApp"
          >
            <WhatsAppIcon />
            <span className="floating-whatsapp-label">Share</span>
          </a>
        )}
      </div>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);
