import manifest from './gallery.manifest.json';

// The portfolio. Each `image` is the base name of a file in assets-src/gallery
// (run `yarn images` after adding one, it writes the web-sized versions and
// updates gallery.manifest.json with their dimensions).
//
// Categories here become the filter buttons on the gallery page automatically.
//
// NOTE: the titles and categories below describe what is visible in each photo.
// Replace them with the real client / event names when you have them.

const entries = [
  {
    image: '01',
    title: 'DSF 2024 Year-End Function',
    category: 'Corporate',
    alt: 'Guests in Santa hats laughing together under a gazebo at a year-end function',
  },
  {
    image: '02',
    title: "Paulinah's Sweet 40",
    category: 'Birthday',
    alt: 'Guests in white and hot pink outfits at a garden party with a glass marquee and orange and pink drapes',
  },
  {
    image: '04',
    title: 'Ballroom 40th Birthday',
    category: 'Birthday',
    alt: 'Light-up number 40 on a mirrored dance floor beside a neon Let’s Party sign, balloon garland and DJ stage',
  },
  {
    image: '03',
    title: 'Izikhothane Night',
    category: 'Nightlife',
    alt: 'A group of friends in bold patterned outfits posing for a night-time photo',
  },
  {
    image: '05',
    title: 'Confetti Dance Floor',
    category: 'Nightlife',
    alt: 'Silhouetted dancers with their hands up as confetti falls under red and blue stage lights',
  },
  {
    image: '06',
    title: 'Kids’ Ninja Birthday',
    category: 'Birthday',
    alt: 'Children in ninja headbands cheering behind a birthday cake and balloons',
  },
];

export const gallery = entries.map((entry) => {
  const size = manifest[entry.image];
  return {
    id: entry.image,
    ...entry,
    width: size?.width ?? 1600,
    height: size?.height ?? 1067,
    thumb: `/gallery/${entry.image}-thumb.webp`,
    full: `/gallery/${entry.image}-full.webp`,
  };
});

export const galleryCategories = [...new Set(gallery.map((item) => item.category))];
