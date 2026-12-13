// Pure booking logic: validation, availability, pricing and the request message.
// No React in here so it can be unit tested (see booking.test.js).

export const EVENT_TYPES = [
  'Birthday',
  'Wedding',
  'Corporate event',
  'Year-end function',
  'Graduation',
  'Baby shower',
  'Engagement party',
  'Other',
];

export const DURATIONS = Array.from({ length: 12 }, (_, i) => i + 1);

// ---------- dates ----------

const pad = (n) => String(n).padStart(2, '0');

/** Local-time 'YYYY-MM-DD' (not UTC, so late evenings don't roll to tomorrow). */
export function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Earliest bookable date as 'YYYY-MM-DD'. */
export function minBookingDate(now = new Date(), leadDays = 1) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + leadDays);
  return toISODate(d);
}

export function isValidISODate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function formatEventDate(iso) {
  if (!isValidISODate(iso)) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('en-ZA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(y, m - 1, d));
}

// ---------- availability ----------

/**
 * Which of the given asset ids can't be booked on `date`.
 * `blocked` has the shape documented in data/availability.js.
 */
export function unavailableOn(date, assetIds, blocked) {
  if (blocked?.all?.includes(date)) return [...assetIds];
  return assetIds.filter((id) => blocked?.byAsset?.[id]?.includes(date));
}

// ---------- pricing ----------

export function formatZAR(amount) {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Estimated total for the selected assets.
 * `total` is only meaningful when `complete` is true, i.e. every selected
 * asset has a price. Otherwise the UI should say "we'll send you a quote".
 */
export function estimateTotal(selected, hours) {
  const priced = selected.filter((asset) => typeof asset.price === 'number');
  const total = priced.reduce(
    (sum, asset) => sum + asset.price * (asset.unit === 'hour' ? Number(hours) || 0 : 1),
    0,
  );
  return {
    total,
    complete: selected.length > 0 && priced.length === selected.length,
    unpriced: selected.length - priced.length,
  };
}

// ---------- validation ----------

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns { field: message } for every invalid field, {} when all is well. */
export function validateEvent(event, { assets, now = new Date(), leadDays = 1, blocked } = {}) {
  const errors = {};

  if (!event.eventType) errors.eventType = 'Tell us what kind of event this is.';

  const min = minBookingDate(now, leadDays);
  if (!event.date) {
    errors.date = 'Pick the date of your event.';
  } else if (!isValidISODate(event.date)) {
    errors.date = 'That date doesn’t look right.';
  } else if (event.date < min) {
    errors.date = `Bookings open from ${formatEventDate(min)}.`;
  } else {
    const clash = unavailableOn(event.date, assets.map((a) => a.id), blocked);
    if (clash.length > 0) {
      const names = assets.filter((a) => clash.includes(a.id)).map((a) => a.name);
      errors.date =
        clash.length === assets.length && assets.length > 1
          ? 'We’re fully booked on this date. Please pick another day.'
          : `Not available on this date: ${names.join(', ')}. Pick another day or remove it.`;
    }
  }

  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(event.startTime ?? '')) {
    errors.startTime = 'Pick a start time.';
  }

  const hours = Number(event.duration);
  if (!Number.isInteger(hours) || hours < 1 || hours > 24) errors.duration = 'Pick how long it runs.';

  const guests = Number(event.guests);
  if (!event.guests || !Number.isInteger(guests) || guests < 1) {
    errors.guests = 'Roughly how many guests? A whole number, 1 or more.';
  }

  if ((event.venue ?? '').trim().length < 2) errors.venue = 'Where is the event taking place?';

  return errors;
}

export function validateContact(contact) {
  const errors = {};
  if ((contact.name ?? '').trim().length < 2) errors.name = 'Tell us your name.';

  const digits = (contact.phone ?? '').replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) errors.phone = 'Enter a mobile number we can reach you on.';

  if (!EMAIL.test((contact.email ?? '').trim())) errors.email = 'Enter a valid email address.';
  return errors;
}

// ---------- outgoing request ----------

/** '079 520 8970', '+27 79 520 8970' or '0795208970' → '27795208970' (wa.me format). */
export function toWhatsAppNumber(input) {
  const digits = String(input ?? '').replace(/\D/g, '');
  if (digits.startsWith('27')) return digits;
  if (digits.startsWith('0')) return `27${digits.slice(1)}`;
  return digits;
}

export function formatPhone(input) {
  const digits = String(input ?? '').replace(/\D/g, '');
  return /^0\d{9}$/.test(digits) ? `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}` : input;
}

export function makeReference(now = new Date()) {
  const random = Math.floor(Math.random() * 36 ** 3)
    .toString(36)
    .toUpperCase()
    .padStart(3, '0');
  return `JPP-${now.getFullYear() % 100}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${random}`;
}

/** Plain-text request, with WhatsApp *bold* markers. */
export function buildMessage({ reference, assets, event, contact, total }) {
  const lines = [
    'Hi Jozi Party Plug! I’d like to request a booking.',
    '',
    `*Event:* ${event.eventType}, about ${event.guests} guests`,
    `*Date:* ${formatEventDate(event.date)}`,
    `*Time:* ${event.startTime} for ${event.duration} ${Number(event.duration) === 1 ? 'hour' : 'hours'}`,
    `*Venue:* ${event.venue.trim()}`,
    '',
    '*What I’d like to book:*',
    ...assets.map((asset) => `• ${asset.name}`),
  ];

  if (total?.complete) lines.push('', `*Estimated total:* ${formatZAR(total.total)}`);
  if (event.notes?.trim()) lines.push('', `*Notes:* ${event.notes.trim()}`);

  lines.push(
    '',
    `*My details:* ${contact.name.trim()}, ${contact.phone.trim()}, ${contact.email.trim()}`,
    `Ref: ${reference}`,
  );
  return lines.join('\n');
}

export function whatsAppLink(phone, message) {
  return `https://wa.me/${toWhatsAppNumber(phone)}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(email, subject, message) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
