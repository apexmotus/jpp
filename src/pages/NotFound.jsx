import { Link } from 'react-router-dom';
import { usePageTitle } from '../lib/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="page-hero page-hero--center">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>
          This party <span className="text-neon">doesn’t exist.</span>
        </h1>
        <p className="page-hero__lead">The page you’re looking for has moved or never was. Let’s get you back to the fun.</p>
        <div className="hero__actions" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn--primary btn--lg">
            Back home
          </Link>
          <Link to="/gallery" className="btn btn--ghost btn--lg">
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
