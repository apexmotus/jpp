// Business details shown across the site. Edit here, not in the components.

export const site = {
  name: 'Jozi Party Plug',
  tagline: 'The plug for everything PARTY!',
  headline: 'Your ultimate event planning partner',

  about: [
    'Say hello to your one stop party plug in Johannesburg. We are here to help you plan your next party, whether it is a birthday, wedding, or any other event. We have a wide range of services to make your party unforgettable.',
    'We have 360 photo booths, DJ sound systems, photographers, videographers, and more. We are here to make your party planning experience as easy and stress-free as possible.',
  ],

  contact: {
    // Local format is fine, it is converted for WhatsApp links in lib/booking.js.
    phone: '0795208970',
    email: 'mollo.t.mponya@gmail.com',
    address: ['32 Princess of Wales, Terrace', 'Johannesburg, Gauteng Province, 2193'],
  },

  social: [
    { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/XTeddyBear187Mp' },
    { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/materialteddybear/' },
  ],

  booking: {
    // Earliest bookable date = today + leadDays. 1 means "from tomorrow".
    leadDays: 1,
  },
};

export const testimonials = [
  {
    text: "Jozi Party Plug made my 30th birthday absolutely unforgettable! The DJ was amazing, the photo booth was a hit, and everything was set up perfectly. I couldn't have asked for a better celebration!",
    author: 'Sarah M.',
  },
  {
    text: 'We hired Jozi Party Plug for our wedding, and it was the best decision we made. Their attention to detail and professionalism made our special day stress-free and magical.',
    author: 'David & Lerato Johnson',
  },
  {
    text: "Our company's year-end function was a huge success thanks to Jozi Party Plug. From sound equipment to decorations, everything was top-notch. Our employees are still talking about it!",
    author: 'Corporate Solutions Ltd.',
  },
];
