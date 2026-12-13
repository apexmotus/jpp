import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Lightbox from '../components/Lightbox';
import { gallery, galleryCategories } from '../data/gallery';
import { usePageTitle } from '../lib/usePageTitle';

export default function Gallery() {
  usePageTitle('Gallery');

  // The filter lives in the URL (?category=Birthday) so a filtered view can be shared.
  const [params, setParams] = useSearchParams();
  const requested = params.get('category');
  const category = galleryCategories.includes(requested) ? requested : null;
  const items = category ? gallery.filter((item) => item.category === category) : gallery;

  const [openIndex, setOpenIndex] = useState(null);

  const choose = (next) => {
    setOpenIndex(null);
    setParams(next ? { category: next } : {}, { replace: true });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Our work</p>
          <h1>
            Parties we’ve <span className="text-neon">plugged into.</span>
          </h1>
          <p className="page-hero__lead">
            A look at the birthdays, year-end functions and nights out we’ve helped bring to life around Johannesburg.
          </p>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <div className="chips" role="group" aria-label="Filter photos by event type">
            <button type="button" className="chip" aria-pressed={!category} onClick={() => choose(null)}>
              All <span>{gallery.length}</span>
            </button>
            {galleryCategories.map((name) => (
              <button
                key={name}
                type="button"
                className="chip"
                aria-pressed={category === name}
                onClick={() => choose(name)}
              >
                {name} <span>{gallery.filter((item) => item.category === name).length}</span>
              </button>
            ))}
          </div>

          <ul className="masonry" aria-label={category ? `${category} photos` : 'All photos'}>
            {items.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="tile"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`View photo: ${item.title}, ${item.category}`}
                  aria-haspopup="dialog"
                >
                  <img
                    src={item.thumb}
                    alt=""
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="tile__meta">
                    <strong>{item.title}</strong>
                    <small>{item.category}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--raised cta-band">
        <div className="container cta-band__inner">
          <h2>
            Want a party like <span className="text-neon">these?</span>
          </h2>
          <p>Pick the DJ, the 360° booth, the lights, whatever you need, and send us your date.</p>
          <Link to="/book" className="btn btn--primary btn--lg">
            Start your booking <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Lightbox items={items} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
    </>
  );
}
