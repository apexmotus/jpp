import { describe, expect, it } from 'vitest';
import {
  buildMessage,
  estimateTotal,
  formatEventDate,
  formatPhone,
  isValidISODate,
  makeReference,
  minBookingDate,
  toISODate,
  toWhatsAppNumber,
  unavailableOn,
  validateContact,
  validateEvent,
  whatsAppLink,
} from './booking';

const dj = { id: 'dj', name: 'DJ Services', price: null, unit: 'event' };
const booth = { id: 'booth', name: '360° Photo Booth', price: null, unit: 'event' };

// 10 Nov 2026, late evening: the local-vs-UTC trap for date maths.
const NOW = new Date(2026, 10, 10, 23, 30);

const goodEvent = {
  eventType: 'Birthday',
  date: '2026-12-12',
  startTime: '18:00',
  duration: '5',
  guests: '40',
  venue: 'Sandton',
  notes: '',
};

describe('dates', () => {
  it('uses local time, not UTC', () => {
    expect(toISODate(NOW)).toBe('2026-11-10');
  });

  it('computes the earliest bookable date from the lead time', () => {
    expect(minBookingDate(NOW, 1)).toBe('2026-11-11');
    expect(minBookingDate(new Date(2026, 11, 31), 1)).toBe('2027-01-01');
  });

  it('rejects impossible dates', () => {
    expect(isValidISODate('2026-02-30')).toBe(false);
    expect(isValidISODate('12/12/2026')).toBe(false);
    expect(isValidISODate('2026-12-12')).toBe(true);
  });

  it('formats a date for people', () => {
    expect(formatEventDate('2026-12-12')).toContain('12');
    expect(formatEventDate('nope')).toBe('');
  });
});

describe('availability', () => {
  const blocked = { all: ['2026-12-25'], byAsset: { dj: ['2026-12-12'] } };

  it('blocks everything on a fully blocked date', () => {
    expect(unavailableOn('2026-12-25', ['dj', 'booth'], blocked)).toEqual(['dj', 'booth']);
  });

  it('blocks only the booked asset', () => {
    expect(unavailableOn('2026-12-12', ['dj', 'booth'], blocked)).toEqual(['dj']);
    expect(unavailableOn('2026-12-13', ['dj', 'booth'], blocked)).toEqual([]);
  });

  it('copes with no availability data', () => {
    expect(unavailableOn('2026-12-12', ['dj'], undefined)).toEqual([]);
  });
});

describe('pricing', () => {
  it('is incomplete while any asset has no price', () => {
    const result = estimateTotal([dj, { ...booth, price: 1000 }], 4);
    expect(result.complete).toBe(false);
    expect(result.unpriced).toBe(1);
  });

  it('adds flat and hourly prices', () => {
    const result = estimateTotal(
      [
        { ...dj, price: 2000, unit: 'hour' },
        { ...booth, price: 1500, unit: 'event' },
      ],
      5,
    );
    expect(result).toEqual({ total: 11500, complete: true, unpriced: 0 });
  });

  it('is not complete for an empty selection', () => {
    expect(estimateTotal([], 4).complete).toBe(false);
  });
});

describe('validateEvent', () => {
  const options = { assets: [dj], now: NOW, leadDays: 1, blocked: { all: [], byAsset: {} } };

  it('accepts a complete event', () => {
    expect(validateEvent(goodEvent, options)).toEqual({});
  });

  it('flags every missing field', () => {
    const errors = validateEvent(
      { eventType: '', date: '', startTime: '', duration: '', guests: '', venue: '' },
      options,
    );
    expect(Object.keys(errors).sort()).toEqual(['date', 'duration', 'eventType', 'guests', 'startTime', 'venue']);
  });

  it('rejects dates before the lead time', () => {
    expect(validateEvent({ ...goodEvent, date: '2026-11-10' }, options).date).toMatch(/open from/);
    expect(validateEvent({ ...goodEvent, date: '2026-11-11' }, options).date).toBeUndefined();
  });

  it('names the asset that is booked out', () => {
    const blocked = { all: [], byAsset: { dj: ['2026-12-12'] } };
    expect(validateEvent(goodEvent, { ...options, blocked }).date).toContain('DJ Services');
  });

  it('says fully booked when every asset clashes', () => {
    const blocked = { all: ['2026-12-12'], byAsset: {} };
    const error = validateEvent(goodEvent, { ...options, assets: [dj, booth], blocked }).date;
    expect(error).toMatch(/fully booked/);
  });

  it('wants a whole number of guests', () => {
    expect(validateEvent({ ...goodEvent, guests: '0' }, options).guests).toBeDefined();
    expect(validateEvent({ ...goodEvent, guests: '12.5' }, options).guests).toBeDefined();
  });
});

describe('validateContact', () => {
  it('accepts good details', () => {
    expect(validateContact({ name: 'Thabo', phone: '079 520 8970', email: 'a@b.co' })).toEqual({});
  });

  it('rejects bad details', () => {
    const errors = validateContact({ name: '', phone: '12', email: 'nope' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'name', 'phone']);
  });
});

describe('outgoing request', () => {
  it('converts South African numbers for wa.me', () => {
    expect(toWhatsAppNumber('0795208970')).toBe('27795208970');
    expect(toWhatsAppNumber('079 520 8970')).toBe('27795208970');
    expect(toWhatsAppNumber('+27 79 520 8970')).toBe('27795208970');
    expect(toWhatsAppNumber('27795208970')).toBe('27795208970');
  });

  it('formats a local number for display', () => {
    expect(formatPhone('0795208970')).toBe('079 520 8970');
  });

  it('makes a readable reference', () => {
    expect(makeReference(new Date(2026, 11, 2))).toMatch(/^JPP-261202-[0-9A-Z]{3}$/);
  });

  it('builds a message with everything the business needs', () => {
    const message = buildMessage({
      reference: 'JPP-261110-ABC',
      assets: [dj, booth],
      event: { ...goodEvent, notes: 'Surprise party, shh' },
      contact: { name: 'Thabo', phone: '0795208970', email: 'a@b.co' },
      total: { complete: false },
    });
    expect(message).toContain('Birthday, about 40 guests');
    expect(message).toContain('Sandton');
    expect(message).toContain('• DJ Services');
    expect(message).toContain('• 360° Photo Booth');
    expect(message).toContain('Surprise party, shh');
    expect(message).toContain('Ref: JPP-261110-ABC');
    expect(message).not.toContain('Estimated total');
  });

  it('includes a total only when every item is priced', () => {
    const message = buildMessage({
      reference: 'R',
      assets: [dj],
      event: goodEvent,
      contact: { name: 'T', phone: '1', email: 'a@b.co' },
      total: { complete: true, total: 2500 },
    });
    expect(message).toMatch(/Estimated total:\* R.*2.?500/);
  });

  it('url-encodes the WhatsApp text', () => {
    const url = whatsAppLink('0795208970', 'Hi & bye\nline 2');
    expect(url).toBe('https://wa.me/27795208970?text=Hi%20%26%20bye%0Aline%202');
  });
});
