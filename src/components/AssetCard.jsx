import { Check, Plus } from 'lucide-react';
import { AssetIcon } from './Icon';
import { formatZAR } from '../lib/booking';
import { useBooking } from '../state/BookingContext';

export function priceLabel(asset) {
  if (typeof asset.price !== 'number') return 'Quote on request';
  return `From ${formatZAR(asset.price)}${asset.unit === 'hour' ? ' / hour' : ''}`;
}

/** One bookable asset. `compact` shows the short blurb (home page) instead of the full description. */
export default function AssetCard({ asset, compact = false }) {
  const { isSelected, toggleAsset } = useBooking();
  const selected = isSelected(asset.id);

  return (
    <article className={`asset-card${selected ? ' is-selected' : ''}`}>
      <div className="asset-card__icon">
        <AssetIcon name={asset.icon} size={26} />
      </div>
      <h3>{asset.name}</h3>
      <p>{compact ? asset.blurb : asset.description}</p>
      <div className="asset-card__foot">
        <span className="asset-card__price">{priceLabel(asset)}</span>
        <button
          type="button"
          className={`btn btn--sm ${selected ? 'btn--primary' : 'btn--ghost'}`}
          aria-label={selected ? `Remove ${asset.name} from my booking` : `Add ${asset.name} to my booking`}
          onClick={() => toggleAsset(asset.id)}
        >
          {selected ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
          {selected ? 'Added' : 'Add'}
        </button>
      </div>
    </article>
  );
}
