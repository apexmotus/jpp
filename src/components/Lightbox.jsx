import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Full-screen photo viewer built on the native <dialog>, which gives us the
 * focus trap, Escape-to-close and inert background for free.
 *
 * `index` is the open photo's position in `items`, or null when closed.
 */
export default function Lightbox({ items, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const swipeStart = useRef(null);
  const open = index !== null && items[index] !== undefined;
  const item = open ? items[index] : null;

  const step = (delta) => onChange((index + delta + items.length) % items.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Warm the cache for the photos either side so next/prev feels instant.
  useEffect(() => {
    if (!open || items.length < 2) return;
    [-1, 1].forEach((delta) => {
      const neighbour = items[(index + delta + items.length) % items.length];
      new Image().src = neighbour.full;
    });
  }, [open, index, items]);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  const onPointerDown = (event) => {
    swipeStart.current = event.clientX;
  };
  const onPointerUp = (event) => {
    if (swipeStart.current === null) return;
    const dx = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      {item && (
        <>
          <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close photo viewer" autoFocus>
            <X size={24} aria-hidden="true" />
          </button>

          <div
            className="lightbox__stage"
            onClick={(event) => event.target === event.currentTarget && onClose()}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            {items.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={() => step(-1)}
                aria-label="Previous photo"
              >
                <ChevronLeft size={28} aria-hidden="true" />
              </button>
            )}

            <img
              key={item.id}
              className="lightbox__img"
              src={item.full}
              alt={item.alt}
              width={item.width}
              height={item.height}
              draggable="false"
            />

            {items.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={() => step(1)}
                aria-label="Next photo"
              >
                <ChevronRight size={28} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="lightbox__caption" aria-live="polite">
            <div>
              <strong>{item.title}</strong>
              <span>
                {item.category} · {index + 1} of {items.length}
              </span>
            </div>
            <Link to="/book" className="btn btn--primary btn--sm">
              Book a party like this
            </Link>
          </div>
        </>
      )}
    </dialog>
  );
}
