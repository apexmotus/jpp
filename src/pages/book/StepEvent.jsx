import Field from './Field';
import { DURATIONS, EVENT_TYPES, minBookingDate } from '../../lib/booking';
import { site } from '../../data/site';
import { useBooking } from '../../state/BookingContext';

/** `errors` holds only the messages that should be visible right now. */
export default function StepEvent({ errors }) {
  const { event, updateEvent } = useBooking();
  const set = (field) => (e) => updateEvent({ [field]: e.target.value });
  const min = minBookingDate(new Date(), site.booking.leadDays);

  return (
    <div className="form-grid">
      <Field id="eventType" label="What are we celebrating?" error={errors.eventType}>
        <select value={event.eventType} onChange={set('eventType')} required>
          <option value="">Choose an event type</option>
          {EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </Field>

      <Field id="guests" label="Expected guests" error={errors.guests} hint="A rough number is fine.">
        <input type="number" inputMode="numeric" min="1" step="1" value={event.guests} onChange={set('guests')} required />
      </Field>

      <Field id="date" label="Event date" error={errors.date}>
        <input type="date" min={min} value={event.date} onChange={set('date')} required />
      </Field>

      <Field id="startTime" label="Start time" error={errors.startTime}>
        <input type="time" value={event.startTime} onChange={set('startTime')} required />
      </Field>

      <Field id="duration" label="How long does it run?" error={errors.duration}>
        <select value={event.duration} onChange={set('duration')} required>
          {DURATIONS.map((hours) => (
            <option key={hours} value={String(hours)}>
              {hours} {hours === 1 ? 'hour' : 'hours'}
            </option>
          ))}
        </select>
      </Field>

      <Field id="venue" label="Venue" error={errors.venue} hint="Name and suburb, or a full address.">
        <input type="text" autoComplete="off" value={event.venue} onChange={set('venue')} required />
      </Field>

      <div className="form-grid__wide">
        <Field id="notes" label="Anything else we should know?" optional>
          <textarea rows="4" value={event.notes} onChange={set('notes')} />
        </Field>
      </div>
    </div>
  );
}
