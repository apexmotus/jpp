import { X } from 'lucide-react';
import { AssetIcon } from '../../components/Icon';
import { formatEventDate, formatZAR } from '../../lib/booking';
import { useBooking } from '../../state/BookingContext';

/** Live "your booking" panel: what's picked, the event details so far, and the price. */
export default function Summary({ step, onEdit }) {
  const { selectedAssets, event, total, removeAsset } = useBooking();
  const count = selectedAssets.length;
  const hours = Number(event.duration);

  const details = [
    event.eventType && ['Event', `${event.eventType}${event.guests ? `, ${event.guests} guests` : ''}`],
    event.date && ['Date', formatEventDate(event.date)],
    event.startTime && ['Time', `${event.startTime} for ${hours} ${hours === 1 ? 'hour' : 'hours'}`],
    event.venue.trim() && ['Venue', event.venue.trim()],
  ].filter(Boolean);

  return (
    <aside className="summary" aria-label="Your booking">
      <h2>Your booking</h2>
      <p className="sr-only" role="status">
        {count} {count === 1 ? 'item' : 'items'} in your booking
      </p>

      {count === 0 ? (
        <p className="summary__empty">Nothing yet. Add the assets you’d like and they’ll show up here.</p>
      ) : (
        <ul className="summary__list">
          {selectedAssets.map((asset) => (
            <li key={asset.id}>
              <span>
                <AssetIcon name={asset.icon} size={18} />
                {asset.name}
              </span>
              {step < 3 && (
                <button type="button" onClick={() => removeAsset(asset.id)} aria-label={`Remove ${asset.name}`}>
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {step === 3 && onEdit && (
        <button type="button" className="link-btn" onClick={() => onEdit(1)}>
          Change assets
        </button>
      )}

      {details.length > 0 && (
        <dl className="summary__details">
          {details.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {step === 3 && onEdit && details.length > 0 && (
        <button type="button" className="link-btn" onClick={() => onEdit(2)}>
          Change event details
        </button>
      )}

      {count > 0 && (
        <div className="summary__total">
          {total.complete ? (
            <>
              <span>Estimated total</span>
              <strong>{formatZAR(total.total)}</strong>
            </>
          ) : (
            <>
              <span>Price</span>
              <strong>Quote on request</strong>
              <small>We’ll confirm pricing when we reply to your request.</small>
            </>
          )}
        </div>
      )}
    </aside>
  );
}
