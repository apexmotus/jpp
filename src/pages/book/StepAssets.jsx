import { useState } from 'react';
import AssetCard from '../../components/AssetCard';
import { assets, CATEGORIES } from '../../data/assets';

export default function StepAssets() {
  const [category, setCategory] = useState(null);
  const visible = category ? assets.filter((asset) => asset.category === category) : assets;

  return (
    <>
      <div className="chips" role="group" aria-label="Filter assets by type">
        <button type="button" className="chip" aria-pressed={!category} onClick={() => setCategory(null)}>
          All <span>{assets.length}</span>
        </button>
        {CATEGORIES.map(({ id, label }) => (
          <button key={id} type="button" className="chip" aria-pressed={category === id} onClick={() => setCategory(id)}>
            {label} <span>{assets.filter((asset) => asset.category === id).length}</span>
          </button>
        ))}
      </div>

      <div className="asset-grid asset-grid--book">
        {visible.map((asset) => (
          <AssetCard key={asset.id} asset={asset} />
        ))}
      </div>
    </>
  );
}
