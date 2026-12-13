// The catalogue of things people can book.
//
// To add or change an item, edit this list. Nothing else needs to change.
//
//   id        unique, url-safe, never reuse an id once it has been booked
//   category  one of CATEGORIES below
//   icon      a key from components/Icon.jsx (ASSET_ICONS)
//   price     number in rand, or null while you have not set a price yet.
//             With null, the booking summary says "we'll send you a quote".
//   unit      'event' = flat price per event, 'hour' = price × event duration
//
// Prices are intentionally null: they have to come from the business owner.

export const CATEGORIES = [
  { id: 'entertainment', label: 'Music & Entertainment' },
  { id: 'capture', label: 'Photo & Video' },
  { id: 'equipment', label: 'Equipment Hire' },
  { id: 'planning', label: 'Planning' },
];

export const assets = [
  {
    id: 'photo-booth-360',
    category: 'capture',
    icon: 'booth',
    name: '360° Photo Booth',
    blurb: 'Slow-mo 360° videos that capture every angle.',
    description:
      'Create stunning 360° videos that capture every angle of your special moments. Perfect for weddings, birthdays, and corporate events.',
    price: null,
    unit: 'event',
  },
  {
    id: 'dj',
    category: 'entertainment',
    icon: 'dj',
    name: 'DJ Services',
    blurb: 'A pro DJ with quality sound to keep the floor full.',
    description:
      'Professional DJs with top-quality sound equipment to keep your party energized with the perfect music selection for your event.',
    price: null,
    unit: 'event',
  },
  {
    id: 'photography',
    category: 'capture',
    icon: 'camera',
    name: 'Photography',
    blurb: 'Event photographers who catch the moments that matter.',
    description:
      'Capture your special moments with our professional photographers who specialize in event photography.',
    price: null,
    unit: 'event',
  },
  {
    id: 'videography',
    category: 'capture',
    icon: 'video',
    name: 'Videography',
    blurb: 'Cinematic coverage of your whole event.',
    description:
      'Professional video services to document your entire event with cinematic quality and creative editing.',
    price: null,
    unit: 'event',
  },
  {
    id: 'sound-system',
    category: 'equipment',
    icon: 'sound',
    name: 'Sound System Hire',
    blurb: 'High-quality sound systems for your event.',
    description: 'Rent a high-quality sound system for your event, whatever the size of the crowd.',
    price: null,
    unit: 'event',
  },
  {
    id: 'lighting',
    category: 'equipment',
    icon: 'light',
    name: 'Lighting Hire',
    blurb: 'Set the mood with proper party lighting.',
    description: 'Rent lighting that sets the mood for your event, from the first guest to the last song.',
    price: null,
    unit: 'event',
  },
  {
    id: 'stage',
    category: 'equipment',
    icon: 'stage',
    name: 'Stage Hire',
    blurb: 'A stage for performers, speeches and DJs.',
    description: 'Rent a stage for performers, speeches, or your DJ, plus other equipment you may need on the day.',
    price: null,
    unit: 'event',
  },
  {
    id: 'event-planning',
    category: 'planning',
    icon: 'plan',
    name: 'Event Planning',
    blurb: 'Full-service planning from concept to execution.',
    description:
      'Full-service event planning from concept to execution, ensuring every detail is perfect for your special day.',
    price: null,
    unit: 'event',
  },
];

export const assetsById = Object.fromEntries(assets.map((asset) => [asset.id, asset]));
