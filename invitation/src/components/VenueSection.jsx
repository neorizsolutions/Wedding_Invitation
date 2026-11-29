import React, { useEffect, useState } from 'react';
import { wedding } from '../content.js';

export default function VenueSection({ Reveal }) {
  const [mapInteractive, setMapInteractive] = useState(false);
  const [mapFailed, setMapFailed] = useState(
    () => typeof navigator !== 'undefined' && navigator.onLine === false,
  );

  useEffect(() => {
    const onOffline = () => setMapFailed(true);
    const onOnline = () => setMapFailed(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  return (
    <section className="venue-section" id="venue">
      <Reveal className="venue-inner">
        <div className="venue-header">
          <h2>The venue</h2>
          <p className="venue-name-lead">{wedding.venue}</p>
          <p className="venue-date">{wedding.weekdayDate}</p>
          {wedding.venueAddress && (
            <p className="venue-address">{wedding.venueAddress}</p>
          )}
        </div>

        <div className="map-card">
          {!mapFailed && wedding.venueEmbedUrl ? (
            <div className="map-frame-wrap">
              <iframe
                title={`Map search for ${wedding.venue}`}
                src={wedding.venueEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={
                  'venue-map-iframe ' + (mapInteractive ? 'interactive' : '')
                }
                onError={() => setMapFailed(true)}
              />
              {!mapInteractive ? (
                <button
                  type="button"
                  className="map-scroll-guard"
                  onClick={() => setMapInteractive(true)}
                  aria-label="Enable interactive map pan and zoom"
                >
                  <span>Tap map to pan &amp; zoom</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="map-lock-button"
                  onClick={() => setMapInteractive(false)}
                >
                  Lock page scroll
                </button>
              )}
            </div>
          ) : (
            <div className="map-fallback">
              <p className="map-fallback-title">{wedding.venue}</p>
              <p className="map-fallback-note">
                Map preview is unavailable here. Open Google Maps to view
                directions.
              </p>
            </div>
          )}
        </div>

        <div className="venue-actions">
          <a
            className="button gold"
            href={wedding.venueMapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
          </a>
          <p className="small-note">
            Opens Google Maps search for {wedding.venue}.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
