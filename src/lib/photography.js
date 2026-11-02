const PHOTO_DIR =
  'https://pub-b61096e0d85d4ca4b13ec99471178910.r2.dev/photography';
const THUMB_DIR =
  '/assets/photography-thumbnails';

export const featuredPhotos = [
  'DSCF0102.jpg',
  'DSCF0350.jpg',
  'DSCF2523.jpg',
  'DSCF4307.jpg',
  'DSCF5688.jpg',
  'DSCF5711.jpg',
  'DSCF6035.jpg',
  'DSCF6151.jpg',
  'DSCF6250.jpg',
  'DSCF6269.jpg',
  'DSCF6486.jpg',
  'DSCF6959.jpg',
  'DSCF7795.jpg',
  'DSCF8298.jpg',
  'DSCF9573.jpg'
].map((filename) => ({
  src: `${PHOTO_DIR}/homepage-new/${filename}`,
  thumbSrc: `${THUMB_DIR}/homepage-new/${filename}`,
  caption: ''
}));

export const projects = [
  {
    slug: 'in-between',
    title: 'In Between',
    year: '2024',
    description:
      'While walking through Karachi, I was drawn to moments when the city seemed to sit in between different states. Animals moved through streets lined with old buildings and high-rises. Everyday life spilled between the street and the sea. Shops opened directly onto public space. People were constantly moving through the spaces in between.\n\nThis series is my way of looking at Karachi through those in-between moments, where different parts of the city briefly meet in the same frame.',
    cover: `${PHOTO_DIR}/in-between/DSCF3498.jpg`,
    photos: [
      'DSCF3498.jpg', 'DSCF2590.jpg', 'DSCF6656.jpg', 'DSCF0750.jpg',
      'DSCF6151.jpg', 'DSCF5711.jpg', 'DSCF1771.jpg', 'DSCF9308.jpg',
      'DSCF3019.jpg', 'DSCF1496.jpg', 'DSCF6465.jpg', 'DSCF0823.jpg'
    ].map((filename) => ({ src: `${PHOTO_DIR}/in-between/${filename}`, thumbSrc: `${THUMB_DIR}/in-between/${filename}`, caption: '' }))
  },
  {
    slug: 'perfect-days',
    title: 'Perfect Days',
    year: '2023-2026',
    description:
      'Berlin is a city whose reputation precedes it: a nightclub mecca for some, a fascinating piece of history for history lovers, and a home to various countercultures for others. When I moved to Berlin in 2023, I felt that I belonged to none of those worlds, and for a while I wondered whether I would ever fit in. Over time, I slowly found my own version of Berlin. For me, a perfect day here rarely involves anything remarkable. Instead, it is an accumulation of small, ordinary moments: soft autumn light illuminating the S-Bahn, something strange left on the pavement, or two people sharing a brief intimacy in the middle of a crowded street.',
    cover: `${PHOTO_DIR}/perfect-days/DSCF0102.jpg`,
    photos: [
      'DSCF0102.jpg', 'DSCF0242.jpg', 'DSCF0353.jpg', 'DSCF0502.jpg',
      'DSCF0551.jpg', 'DSCF0774.jpg', 'DSCF1391.jpg', 'DSCF1469.jpg',
      'DSCF1498.jpg', 'DSCF1919.jpg', 'DSCF2033.jpg', 'DSCF2228.jpg',
      'DSCF2359.jpg', 'DSCF2718.jpg', 'DSCF2999.jpg', 'DSCF3052.jpg',
      'DSCF3650.jpg', 'DSCF3823.jpg', 'DSCF3853.jpg', 'DSCF3856.jpg',
      'DSCF5311.jpg', 'DSCF5582.jpg', 'DSCF5620.jpg', 'DSCF5639.jpg',
      'DSCF5643.jpg', 'DSCF5683.jpg', 'DSCF5999.jpg', 'DSCF6127.jpg',
      'DSCF6164.jpg', 'DSCF7373.jpg', 'DSCF7821.jpg', 'DSCF7891.jpg',
      'DSCF8464.jpg', 'DSCF8769.jpg', 'DSCF9094.jpg'
    ].map((filename) => ({ src: `${PHOTO_DIR}/perfect-days/${filename}`, thumbSrc: `${THUMB_DIR}/perfect-days/${filename}`, caption: '' }))
  },
  {
    slug: 'europe',
    title: 'Europe',
    year: '2022-2026',
    description:
      'Photographs from across European cities.',
    cover: `${PHOTO_DIR}/europe/DSCF0338.jpg`,
    photos: [
      'DSCF0338.jpg', 'DSCF0470.jpg', 'DSCF0694.jpg', 'DSCF0704.jpg',
      'DSCF3178.jpg', 'DSCF4420.jpg', 'DSCF4718.jpg', 'DSCF5944.jpg', 'DSCF6022.jpg',
      'DSCF6035.jpg', 'DSCF9450.jpg', 'DSCF9530.jpg', 'DSCF9545.jpg', 'DSCF9552.jpg',
      'DSCF9554.jpg', 'DSCF9558.jpg', 'DSCF9573.jpg', 'DSCF9699.jpg', 'DSCF9772.jpg',
      'DSCF9788.jpg'
    ].map((filename) => ({ src: `${PHOTO_DIR}/europe/${filename}`, thumbSrc: `${THUMB_DIR}/europe/${filename}`, caption: '' }))
  },
  {
    slug: 'a-weekend-in-the-rain',
    title: 'A Weekend in the Rain',
    year: '',
    description:
      'This small series follows a rain-soaked weekend in Bologna. The rain seemed endless, yet the city never stopped: people kept moving through the streets, navigating the weather and going about their lives.',
    cover: `${PHOTO_DIR}/a-weekend-in-the-rain/DSCF5693.jpg`,
    photos: [
      'DSCF5693.jpg', 'DSCF5821.jpg', 'DSCF5824.jpg', 'DSCF5872.jpg',
      'DSCF5883.jpg', 'DSCF5885.jpg', 'DSCF5900.jpg', 'DSCF5916.jpg',
      'DSCF5952.jpg', 'DSCF5958.jpg', 'DSCF5974.jpg'
    ].map((filename) => ({ src: `${PHOTO_DIR}/a-weekend-in-the-rain/${filename}`, thumbSrc: `${THUMB_DIR}/a-weekend-in-the-rain/${filename}`, caption: '' }))
  },
  {
    slug: 'solar',
    title: 'Solar',
    year: '2026',
    description:
      'For a brief moment on the afternoon of August 12, 2026, people spilled into the streets, trying to catch a glimpse of the first total solar eclipse visible in Europe in over two decades. In Berlin, you could find people flocking to high ground and gathering on bridges, as the sun was obscured by nearly 90%. Even on moving trains, travelers did not want to miss the rare celestial event, and so they made do with pinhole cameras.',
    cover: `${PHOTO_DIR}/solar/DSCF9340.jpg`,
    photos: [
      'DSCF9340.jpg', 'DSCF9351.jpg', 'DSCF9356.jpg', 'DSCF9360.jpg',
      'DSCF9376.jpg', 'DSCF9392.jpg', 'DSCF9395.jpg', 'DSCF9403.jpg',
      'DSCF9418.jpg', 'DSCF9431.jpg',
      'DSCF9465.jpg', 'DSCF9468.jpg', 'DSCF9502.jpg', 'DSCF9506.jpg',
      'DSCF9521.jpg'
    ].map((filename) => ({ src: `${PHOTO_DIR}/solar/${filename}`, thumbSrc: `${THUMB_DIR}/solar/${filename}`, caption: '' }))
  }
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

export function listProjectSlugs() {
  return projects.map((p) => ({ slug: p.slug }));
}
