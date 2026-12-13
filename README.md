# Jozi Party Plug

Website for Jozi Party Plug: people browse the services, look through the portfolio gallery, and put together a booking request for their party.

Vite + React 19 + React Router. No backend yet (see [Bookings](#bookings)).

## Running it

```bash
yarn install
yarn dev        # http://localhost:3000
yarn test       # unit tests for the booking logic
yarn build      # production build into dist/
```

## Where things live

| To change…                    | Edit                                            |
| ----------------------------- | ----------------------------------------------- |
| Phone, email, address, social | `src/data/site.js`                              |
| What can be booked, prices    | `src/data/assets.js`                            |
| Dates that are fully booked   | `src/data/availability.js`                      |
| Gallery photos and captions   | `src/data/gallery.js` + `assets-src/gallery/`   |
| Colours, fonts, spacing       | `src/styles/tokens.css`                         |

### Adding gallery photos

1. Drop the original into `assets-src/gallery/` (any size, e.g. straight off a camera).
2. Run `yarn images`. It writes web-sized WebP copies to `public/gallery/` and records each photo's dimensions.
3. Add an entry for it in `src/data/gallery.js` (title, category, a short description for screen readers).

The category filter buttons on the gallery page are built from the categories you use.

### Prices

Every asset in `src/data/assets.js` has `price: null`, which shows as "Quote on request". Set a number (rand) and the booking summary shows it, and once every selected item has a price it shows an estimated total. `unit: 'hour'` multiplies by the event length.

### Blocking dates

Add dates to `src/data/availability.js` and the booking form stops people choosing them for the assets affected. This is a hand-kept list until bookings are stored somewhere.

## Bookings

The booking flow is three steps: pick assets, enter event details, enter contact details and send.

There is no server. "Send" builds a ready-written message and opens WhatsApp (to the number in `site.js`) or the person's email app. The request only reaches the business when the person presses send there. The in-progress booking is kept in the browser's `localStorage` so it survives a refresh.

All the booking rules (date limits, availability, pricing, message text) are plain functions in `src/lib/booking.js` with tests in `src/lib/booking.test.js`.

When it's time for real bookings, the seams are:

- `src/data/availability.js` → load blocked dates from the database instead.
- `onSend` in `src/pages/Book.jsx` → POST the booking to an API instead of opening WhatsApp.

## Deploying

Deployed on Vercel. `vercel.json` rewrites every path to `index.html` so `/gallery` and `/book` work on a refresh or shared link.
