import { Mail, MessageCircle } from 'lucide-react';
import Field from './Field';
import { useBooking } from '../../state/BookingContext';

/** Contact details, plus the two ways of sending the request. */
export default function StepContact({ errors, onSend, missingAssets }) {
  const { contact, updateContact } = useBooking();
  const set = (field) => (e) => updateContact({ [field]: e.target.value });

  return (
    <>
      <div className="form-grid">
        <div className="form-grid__wide">
          <Field id="name" label="Your name" error={errors.name}>
            <input type="text" autoComplete="name" value={contact.name} onChange={set('name')} required />
          </Field>
        </div>
        <Field id="phone" label="Mobile number" error={errors.phone}>
          <input type="tel" autoComplete="tel" inputMode="tel" value={contact.phone} onChange={set('phone')} required />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" value={contact.email} onChange={set('email')} required />
        </Field>
      </div>

      <div className="send-box">
        <h3>Send your request</h3>
        <p>
          Your request goes to us as a ready-written message. Pick WhatsApp or email, check it over, and press send.
        </p>
        {missingAssets && <p className="field__error">Add at least one asset to your booking first.</p>}
        <div className="send-box__buttons">
          <button type="button" className="btn btn--primary btn--lg" onClick={() => onSend('whatsapp')}>
            <MessageCircle size={20} aria-hidden="true" /> Send on WhatsApp
          </button>
          <button type="button" className="btn btn--ghost btn--lg" onClick={() => onSend('email')}>
            <Mail size={20} aria-hidden="true" /> Send by email
          </button>
        </div>
        <p className="send-box__note">
          Your details are saved on this device only, so you can come back to this booking. They’re shared with us only
          when you send the message.
        </p>
      </div>
    </>
  );
}
