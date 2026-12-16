import { useEffect, useState } from 'react';
import { CATEGORY_TINTS } from '../data/events';

/** Event image with a tinted ✦ placeholder (as in the Figma cards) when no image is available. */
export default function EventBanner({ event, className = '', children }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [event.image]);

  const showImage = event.image && !failed;
  const tint = CATEGORY_TINTS[event.category] || '#eae7ff';

  return (
    <div className={`event-banner ${className}`} style={{ background: tint }}>
      {showImage ? (
        <img src={event.image} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="event-banner__star" aria-hidden="true">
          ✦
        </span>
      )}
      {children}
    </div>
  );
}
