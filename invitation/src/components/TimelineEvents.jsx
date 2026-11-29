import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { events } from '../content.js';

export default function TimelineEvents({ Reveal }) {
  const listRef = useRef();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.78', 'end 0.75'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="celebrations section" id="celebrations">
      <Reveal className="section-heading section-heading-center">
        <h2>The celebrations</h2>
        <p>
          Three days of warmth, traditions, and shared joy with our families.
        </p>
      </Reveal>

      <div className="timeline" ref={listRef}>
        <div className="timeline-track" aria-hidden="true">
          <motion.div
            className="timeline-progress"
            style={reduced ? { scaleY: 1 } : { scaleY: lineScale }}
          />
        </div>

        <div className="timeline-items">
          {events.map((event, index) => {
            const isReverse = index % 2 === 1;
            return (
              <motion.article
                key={event.id}
                className={'timeline-item ' + (isReverse ? 'reverse' : '')}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="timeline-node" aria-hidden="true" />
                <div className="timeline-media">
                  <div className="event-image">
                    <img
                      src={'/assets/' + event.image}
                      alt={event.alt}
                      width={event.width}
                      height={event.height}
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="timeline-body">
                  <p className="timeline-date">{event.date}</p>
                  <span className="event-ml" lang="ml">
                    {event.malayalam}
                  </span>
                  <h3>{event.title}</h3>
                  <p className="timeline-desc">{event.description}</p>
                  {(event.time || event.location) && (
                    <div className="timeline-meta">
                      {event.time && <span>{event.time}</span>}
                      {event.location && <span>{event.location}</span>}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
