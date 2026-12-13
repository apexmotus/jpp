import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SocialIcon } from './Icon';
import { site } from '../data/site';
import { formatPhone } from '../lib/booking';

export default function Footer() {
  const { contact } = site;

  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <img src="/images/logo.jpeg" alt="" width="42" height="42" />
              <span>{site.name}</span>
            </Link>
            <p>{site.tagline} Birthdays, weddings, corporate events and everything in between, across Johannesburg.</p>
            <div className="social-links">
              {site.social.map((network) => (
                <a key={network.id} href={network.url} target="_blank" rel="noreferrer" aria-label={network.name}>
                  <SocialIcon name={network.id} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3>Explore</h3>
            <ul>
              <li>
                <Link to="/book">Book your party</Link>
              </li>
              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
              <li>
                <Link to="/#services">Services</Link>
              </li>
              <li>
                <Link to="/#about">About us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Get in touch</h3>
            <ul className="contact-list">
              <li>
                <Phone size={18} aria-hidden="true" />
                <a href={`tel:${contact.phone}`}>{formatPhone(contact.phone)}</a>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <address style={{ fontStyle: 'normal' }}>
                  {contact.address.map((line) => (
                    <span key={line} style={{ display: 'block' }}>
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>Made in Johannesburg</span>
        </div>
      </div>
    </footer>
  );
}
