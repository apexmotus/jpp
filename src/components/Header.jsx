import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { site } from '../data/site';
import { useBooking } from '../state/BookingContext';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const { selected } = useBooking();
  const count = selected.length;

  // Close the mobile menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label={`${site.name}, home`}>
          <img src="/images/logo.jpeg" alt="" width="42" height="42" />
          <span>{site.name}</span>
        </Link>

        <nav className="nav" id="site-nav" aria-label="Main" data-open={open}>
          <NavLink to="/" end>
            Home
          </NavLink>
          <Link to="/#services">Services</Link>
          <NavLink to="/gallery">Gallery</NavLink>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </nav>

        <Link
          to="/book"
          className="btn btn--primary btn--sm header-cta"
          aria-label={count > 0 ? `Book now, ${count} ${count === 1 ? 'item' : 'items'} selected` : 'Book now'}
        >
          <CalendarCheck size={18} aria-hidden="true" />
          Book now
          {count > 0 && <span className="badge">{count}</span>}
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
