import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { photos } from '../content.js';

function LightboxDialog({ index, setIndex, onClose }) {
  const dialogRef = useRef();
  const closeBtnRef = useRef();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = dialogRef.current;
    el.showModal();
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      if (el.open) el.close();
    };
  }, []);

  const photo = photos[index];

  return (
    <dialog
      id="lightbox"
      ref={dialogRef}
      aria-label="Couple photo lightbox"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') setIndex((index + 1) % photos.length);
        if (e.key === 'ArrowLeft') {
          setIndex((index + photos.length - 1) % photos.length);
        }
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close photo view"
      >
        ×
      </button>
      <button
        type="button"
        className="lightbox-prev"
        onClick={() => setIndex((index + photos.length - 1) % photos.length)}
        aria-label="Previous photograph"
      >
        ‹
      </button>
      <figure>
        <AnimatePresence mode="wait">
          <motion.img
            key={photo.src}
            src={'/assets/' + photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        </AnimatePresence>
        <figcaption>
          {photo.caption}{' '}
          <small>
            {index + 1} / {photos.length}
          </small>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-next"
        onClick={() => setIndex((index + 1) % photos.length)}
        aria-label="Next photograph"
      >
        ›
      </button>
    </dialog>
  );
}

function FullGalleryDialog({ onSelectPhoto, onClose }) {
  const dialogRef = useRef();
  const closeBtnRef = useRef();

  useEffect(() => {
    const el = dialogRef.current;
    el.showModal();
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      if (el.open) el.close();
    };
  }, []);

  return (
    <dialog
      id="full-gallery-modal"
      ref={dialogRef}
      aria-labelledby="full-gallery-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="full-gallery-shell">
        <div className="full-gallery-head">
          <h3 id="full-gallery-title">Full gallery</h3>
          <button
            ref={closeBtnRef}
            type="button"
            className="full-gallery-close"
            onClick={onClose}
            aria-label="Close full gallery"
          >
            ×
          </button>
        </div>
        <div className="full-gallery-grid">
          {photos.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              className="full-gallery-card"
              onClick={() => onSelectPhoto(idx)}
              aria-label={`View photograph ${idx + 1}: ${photo.caption}`}
            >
              <span className="full-gallery-thumb">
                <img
                  src={'/assets/' + photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
              </span>
              <span className="full-gallery-caption">{photo.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export default function GallerySection({ Reveal }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showFullModal, setShowFullModal] = useState(false);
  const [returnToFullModal, setReturnToFullModal] = useState(false);
  const triggerRef = useRef();
  const previewPhotos = photos.slice(0, 4);

  return (
    <section className="gallery section" id="gallery">
      <Reveal className="section-heading section-heading-center">
        <h2>Moments together</h2>
      </Reveal>

      <div className="couple-gallery">
        {previewPhotos.map((photo, i) => (
          <Reveal
            key={photo.src}
            className="photo-block"
            delay={(i % 2) * 0.08}
          >
            <button
              type="button"
              className="couple-photo"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setReturnToFullModal(false);
                setLightboxIndex(i);
              }}
              aria-label={'Open photo: ' + photo.caption}
            >
              <img
                src={'/assets/' + photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
            </button>
            <p className="photo-description">{photo.caption}</p>
          </Reveal>
        ))}
      </div>

      {photos.length > 4 && (
        <div className="gallery-actions">
          <button
            type="button"
            className="button"
            onClick={(e) => {
              triggerRef.current = e.currentTarget;
              setShowFullModal(true);
            }}
          >
            View full gallery ({photos.length})
          </button>
        </div>
      )}

      {showFullModal && lightboxIndex === null && (
        <FullGalleryDialog
          onSelectPhoto={(idx) => {
            setReturnToFullModal(true);
            setShowFullModal(false);
            setLightboxIndex(idx);
          }}
          onClose={() => {
            setShowFullModal(false);
            triggerRef.current?.focus();
          }}
        />
      )}

      {lightboxIndex !== null && (
        <LightboxDialog
          index={lightboxIndex}
          setIndex={setLightboxIndex}
          onClose={() => {
            setLightboxIndex(null);
            if (returnToFullModal) {
              setReturnToFullModal(false);
              setShowFullModal(true);
            } else {
              triggerRef.current?.focus();
            }
          }}
        />
      )}
    </section>
  );
}
