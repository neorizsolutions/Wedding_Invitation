import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { opening } from '../content.js';

export default function Cover({ stage, onOpen, onComplete }) {
  const reduced = useReducedMotion();
  const openBtnRef = useRef();

  useEffect(() => {
    if (stage === 'closed') {
      openBtnRef.current?.focus();
    }
  }, [stage]);

  useEffect(() => {
    if (stage !== 'opening') return;
    const timeout = setTimeout(onComplete, reduced ? 360 : 1450);
    return () => clearTimeout(timeout);
  }, [stage, reduced, onComplete]);

  if (stage === 'open') return null;

  const isOpening = stage === 'opening';

  return (
    <motion.div
      className="invitation-cover"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-heading"
      initial={{ opacity: 1 }}
      animate={reduced && isOpening ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
    >
      <motion.div
        className="cover-panel cover-panel-left"
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={!reduced && isOpening ? { x: '-100%' } : { x: '0%' }}
        transition={{
          duration: 1.15,
          delay: 0.18,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <div className="cover-pattern" />
      </motion.div>

      <motion.div
        className="cover-panel cover-panel-right"
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={!reduced && isOpening ? { x: '100%' } : { x: '0%' }}
        transition={{
          duration: 1.15,
          delay: 0.18,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <div className="cover-pattern" />
      </motion.div>

      <motion.div
        className="cover-card"
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={
          isOpening
            ? { opacity: 0, y: reduced ? 0 : -18 }
            : { opacity: 1, y: 0 }
        }
        transition={{
          duration: isOpening ? 0.35 : 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <svg
          className="cover-motif"
          viewBox="0 0 120 24"
          width="120"
          height="24"
          aria-hidden="true"
        >
          <path
            d="M4 12h38M78 12h38M60 4c3 4 3 12 0 16-3-4-3-12 0-16ZM51 12c4-3 14-3 18 0-4 3-14 3-18 0Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="cover-label">{opening.label}</p>
        <h1 id="cover-heading" className="cover-names">
          <span className="name-group">{opening.groom}</span>{' '}
          <span className="name-group">
            <span className="name-amp">&amp;</span> {opening.bride}
          </span>
        </h1>
        <div className="cover-divider" aria-hidden="true" />
        <p className="cover-subtitle">{opening.subtitle}</p>
        <button
          ref={openBtnRef}
          type="button"
          className="cover-button"
          onClick={onOpen}
          disabled={isOpening}
        >
          {opening.cta}
        </button>
      </motion.div>
    </motion.div>
  );
}
