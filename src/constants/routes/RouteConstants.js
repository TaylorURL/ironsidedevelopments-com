/** Every page the site serves, in sitemap order. */
export const pagePaths = [
  '/',
  '/residential',
  '/commercial',
  '/projects',
  '/about',
  '/contact',
  '/privacy',
];

/** The menu. `about` is the line under each name in the phone menu. */
export const navLinks = [
  { to: '/residential', label: 'Residential', about: 'Driveways, patios, foundations and repairs' },
  { to: '/commercial', label: 'Commercial', about: 'Commercial, industrial, civil and municipal' },
  { to: '/projects', label: 'Our Work', about: 'Photos from our jobs' },
  { to: '/about', label: 'About', about: 'The crew and how we build' },
  { to: '/contact', label: 'Contact', about: 'Call, write or get a free estimate' },
];
