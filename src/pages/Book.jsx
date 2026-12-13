import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { blockedDates } from '../data/availability';
import { site } from '../data/site';
import {
  buildMessage,
  makeReference,
  mailtoLink,
  validateContact,
  validateEvent,
  whatsAppLink,
} from '../lib/booking';
import { usePageTitle } from '../lib/usePageTitle';
import { useBooking } from '../state/BookingContext';
import StepAssets from './book/StepAssets';
import StepContact from './book/StepContact';
import StepEvent from './book/StepEvent';
import Summary from './book/Summary';

const STEPS = [
  { n: 1, label: 'Assets' },
  { n: 2, label: 'The event' },
  { n: 3, label: 'Send' },
];
const TITLES = {
  1: 'What would you like to book?',
  2: 'Tell us about the day',
  3: 'Almost there',
};

const focusFirstInvalid = () =>
  requestAnimationFrame(() => document.querySelector('.book__main [aria-invalid="true"]')?.focus());

export default function Book() {
  usePageTitle('Book your party');
  const { selectedAssets, event, contact, total, reset } = useBooking();

  const [step, setStep] = useState(1);
  const [attempted, setAttempted] = useState({ event: false, contact: false });
  const [sent, setSent] = useState(null); // { reference, channel, message, url }
  const [copied, setCopied] = useState(false);

  const headingRef = useRef(null);
  const viewKey = sent ? 'sent' : step;
  const previousView = useRef(viewKey);

  // Move focus to the new heading when the view changes (not on first load).
  useEffect(() => {
    if (previousView.current === viewKey) return;
    previousView.current = viewKey;
    headingRef.current?.focus();
  }, [viewKey]);

  const eventErrors = useMemo(
    () => validateEvent(event, { assets: selectedAssets, leadDays: site.booking.leadDays, blocked: blockedDates }),
    [event, selectedAssets],
  );
  const contactErrors = useMemo(() => validateContact(contact), [contact]);

  // Errors only show after a first attempt, except the date: availability
  // feedback is useful the moment a date is picked.
  const visibleEventErrors = Object.fromEntries(
    Object.entries(eventErrors).filter(([field]) => attempted.event || (field === 'date' && event.date)),
  );
  const visibleContactErrors = attempted.contact ? contactErrors : {};

  const noAssets = selectedAssets.length === 0;

  const goTo = (n) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onContinue = (e) => {
    e?.preventDefault();
    if (step === 1) {
      if (!noAssets) goTo(2);
    } else if (step === 2) {
      if (Object.keys(eventErrors).length > 0) {
        setAttempted((a) => ({ ...a, event: true }));
        focusFirstInvalid();
      } else {
        goTo(3);
      }
    }
  };

  const onSend = (channel) => {
    setAttempted((a) => ({ ...a, contact: true }));

    // The booking can't have changed since step 2, but never send a bad one.
    if (noAssets) return;
    if (Object.keys(eventErrors).length > 0) {
      setAttempted((a) => ({ ...a, event: true }));
      goTo(2);
      return;
    }
    if (Object.keys(contactErrors).length > 0) {
      focusFirstInvalid();
      return;
    }

    const reference = makeReference();
    const message = buildMessage({ reference, assets: selectedAssets, event, contact, total });
    const url =
      channel === 'whatsapp'
        ? whatsAppLink(site.contact.phone, message)
        : mailtoLink(site.contact.email, `Booking request ${reference}`, message);

    if (channel === 'whatsapp') window.open(url, '_blank', 'noopener');
    else window.location.href = url;

    setSent({ reference, channel, message, url });
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(sent.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: the message is also shown in full below to copy by hand.
    }
  };

  const startOver = () => {
    reset();
    setSent(null);
    setStep(1);
    setAttempted({ event: false, contact: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow">Book your party</p>
          <h1>
            Let’s <span className="text-neon">plug you in.</span>
          </h1>
        </div>
      </section>

      <section className="section book-section">
        <div className="container">
          {sent ? (
            <div className="done">
              <span className="done__icon">
                <Check size={32} aria-hidden="true" />
              </span>
              <h2 ref={headingRef} tabIndex={-1}>
                {sent.channel === 'whatsapp' ? 'One more tap: press send' : 'Your email is ready to send'}
              </h2>
              <p className="done__lead">
                We’ve opened {sent.channel === 'whatsapp' ? 'WhatsApp' : 'your email app'} with your request written out.
                <strong> It only reaches us once you press send there.</strong>
              </p>
              <p>
                Reference: <strong className="done__ref">{sent.reference}</strong>
              </p>

              <ol className="done__next">
                <li>You press send.</li>
                <li>We check that everything you picked is free on your date.</li>
                <li>We reply to confirm and send your quote.</li>
              </ol>

              <div className="done__actions">
                <a className="btn btn--primary" href={sent.url} target={sent.channel === 'whatsapp' ? '_blank' : undefined} rel="noreferrer">
                  {sent.channel === 'whatsapp' ? <MessageCircle size={18} aria-hidden="true" /> : <Mail size={18} aria-hidden="true" />}
                  Open {sent.channel === 'whatsapp' ? 'WhatsApp' : 'email'} again
                </a>
                <button type="button" className="btn btn--ghost" onClick={copyMessage}>
                  {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy request text'}
                </button>
              </div>

              <details className="done__message">
                <summary>See the message</summary>
                <pre>{sent.message}</pre>
              </details>

              <div className="done__links">
                <button type="button" className="link-btn" onClick={() => setSent(null)}>
                  Back to my booking
                </button>
                <button type="button" className="link-btn" onClick={startOver}>
                  Start a new booking
                </button>
              </div>
            </div>
          ) : (
            <>
              <ol className="stepper" aria-label="Booking progress">
                {STEPS.map(({ n, label }) => (
                  <li
                    key={n}
                    className={n === step ? 'is-current' : n < step ? 'is-done' : undefined}
                    aria-current={n === step ? 'step' : undefined}
                  >
                    <button type="button" disabled={n > step} onClick={() => goTo(n)}>
                      <span>{n < step ? <Check size={16} aria-hidden="true" /> : n}</span>
                      {label}
                    </button>
                  </li>
                ))}
              </ol>

              <div className="book" data-step={step}>
                <form className="book__main" noValidate onSubmit={onContinue}>
                  <h2 ref={headingRef} tabIndex={-1}>
                    {TITLES[step]}
                  </h2>

                  {step === 1 && <StepAssets />}
                  {step === 2 && <StepEvent errors={visibleEventErrors} />}
                  {step === 3 && <StepContact errors={visibleContactErrors} onSend={onSend} missingAssets={noAssets} />}

                  <div className="step-actions">
                    {step > 1 && (
                      <button type="button" className="btn btn--ghost" onClick={() => goTo(step - 1)}>
                        <ArrowLeft size={18} aria-hidden="true" /> Back
                      </button>
                    )}
                    {step < 3 && (
                      <button type="submit" className="btn btn--primary btn--lg" disabled={step === 1 && noAssets}>
                        Continue <ArrowRight size={20} aria-hidden="true" />
                      </button>
                    )}
                    {step === 1 && noAssets && <p className="step-actions__hint">Pick at least one asset to continue.</p>}
                  </div>
                </form>

                <div className="book__aside">
                  <Summary step={step} onEdit={goTo} />
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
