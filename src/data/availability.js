// Dates that cannot be booked. Dates are 'YYYY-MM-DD'.
//
// This is a stand-in until bookings live in a database: a hand-kept list that
// the booking form checks before letting someone continue. When a backend
// exists, replace this file's export with data fetched from it, the booking
// form only relies on the shape below.
//
//   all      dates when nothing at all is available (public holidays, a full house)
//   byAsset  dates when one specific asset is taken: { 'dj': ['2026-12-12'] }
//
// Example:
//   export const blockedDates = {
//     all: ['2026-12-25'],
//     byAsset: { 'photo-booth-360': ['2026-12-12', '2026-12-19'] },
//   };

export const blockedDates = {
  all: [],
  byAsset: {},
};
