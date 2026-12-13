import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, ListChecks, Quote, Send } from 'lucide-react';
import AssetCard from '../components/AssetCard';
import { assets } from '../data/assets';
import { gallery } from '../data/gallery';
import { site, testimonials } from '../data/site';
import { usePageTitle } from '../lib/usePageTitle';
import { useBooking } from '../state/BookingContext';

const photo = (id) => gallery.find((item) => item.id === id);

const STEPS = [
  {
    icon: ListChecks,
    title: 'Pick your assets',
    text: 'Choose the DJ, 360° booth, sound, lighting and anything else your party needs.',
  },
  {
    icon: CalendarDays,
    title: 'Tell us about the day',
    text: 'Date, time, venue and guest count. We check that everything you picked is free.',
  },
  {
    icon: Send,
    title: 'Send your request',
    text: 'It lands with us on WhatsApp or email. We confirm availability and your quote, then lock it in.',
  },
];

export default function Home() {
  usePageTitle();
  const { selected } = useBooking();
  const hero = photo('04');
  const heroSmallA = photo('01');
  const heroSmallB = photo('06');

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Johannesburg’s party plug</p>
            <h1>
              Everything your party needs. <span className="text-neon">One plug.</span>
            </h1>
            <p className="hero__lead">
              360° photo booths, DJs and sound, lighting, stages, photographers and planning. Pick what you need, choose
              your date, and book it all in one go.
            </p>
            <div className="hero__actions">
              <Link to="/book" className="btn btn--primary btn--lg">
                Book your party <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link to="/gallery" className="btn btn--ghost btn--lg">
                See our work
              </Link>
            </div>
          </div>

          <div className="hero__media">
            <img
              className="hero__photo hero__photo--main"
              src={hero.full}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              fetchPriority="high"
            />
            <img
              className="hero__photo hero__photo--a"
              src={heroSmallA.thumb}
              alt={heroSmallA.alt}
              width={heroSmallA.width}
              height={heroSmallA.height}
            />
            <img
              className="hero__photo hero__photo--b"
              src={heroSmallB.thumb}
              alt={heroSmallB.alt}
              width={heroSmallB.width}
              height={heroSmallB.height}
            />
          </div>
        </div>
      </section>

      {/* ---------- what you can book ---------- */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What you can book</p>
              <h2>Build your party, piece by piece.</h2>
            </div>
            <p>Add what you want to your booking as you browse. Nothing is sent until you say so.</p>
          </div>

          <div className="asset-grid">
            {assets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} compact />
            ))}
          </div>

          <div className="center-row">
            <Link to="/book" className="btn btn--primary btn--lg">
              {selected.length > 0 ? `Continue your booking (${selected.length})` : 'Start your booking'}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="section section--raised">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2>Three steps. No back-and-forth.</h2>
            </div>
          </div>
          <ol className="steps">
            {STEPS.map(({ icon: StepIcon, title, text }, index) => (
              <li key={title} className="step-card">
                <span className="step-card__num">{index + 1}</span>
                <StepIcon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- gallery teaser ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our work</p>
              <h2>Parties we’ve plugged into.</h2>
            </div>
            <Link to="/gallery" className="btn btn--ghost">
              View the full gallery <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="bento">
            {gallery.slice(0, 6).map((item, index) => (
              <Link key={item.id} to="/gallery" className={`bento__item bento__item--${index + 1}`}>
                <img src={item.thumb} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
                <span className="tile__meta">
                  <strong>{item.title}</strong>
                  <small>{item.category}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- testimonials ---------- */}
      <section className="section section--raised">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Kind words</p>
              <h2>What our clients say.</h2>
            </div>
          </div>
          <div className="quotes">
            {testimonials.map((item) => (
              <figure key={item.author} className="quote-card">
                <Quote size={28} aria-hidden="true" />
                <blockquote>{item.text}</blockquote>
                <figcaption>{item.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- about ---------- */}
      <section className="section" id="about">
        <div className="container about">
          <div>
            <p className="eyebrow">About us</p>
            <h2>
              The plug for <span className="text-neon">everything party.</span>
            </h2>
            {site.about.map((paragraph) => (
              <p key={paragraph} className="about__text">
                {paragraph}
              </p>
            ))}
            <Link to="/book" className="btn btn--primary btn--lg">
              Book your party <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
          <img
            className="about__photo"
            src={photo('02').full}
            alt={photo('02').alt}
            width={photo('02').width}
            height={photo('02').height}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
    </>
  );
}
