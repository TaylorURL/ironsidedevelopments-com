/* global process */
// Every business fact the site states, so a change is one edit.
// Leave an unknown fact out; never fill in a plausible value, because it will be published as fact.

const buildEnv = (typeof import.meta === 'object' && import.meta.env) || {};
const nodeEnv = (typeof process === 'object' && process.env) || {};

// Must match the served domain: canonicals that name another domain drop this site from search.
const siteUrl = (
  buildEnv.VITE_SITE_URL ||
  nodeEnv.VITE_SITE_URL ||
  'https://ironside.taylorurl.com'
).replace(/\/$/, '');

// The one switch from preview to live site: off, every page says noindex, robots.txt is closed
// and the preview note shows. Set VITE_SITE_INDEXABLE=true once the company's own domain serves it.
const indexFlag = buildEnv.VITE_SITE_INDEXABLE ?? nodeEnv.VITE_SITE_INDEXABLE;
export const indexable = String(indexFlag ?? 'false') === 'true';

export const company = {
  legalName: 'Ironside Developments LLC',
  name: 'Ironside Developments',
  shortName: 'Ironside',
  url: siteUrl,
  phone: '713-701-9015',
  email: 'info@ironsidedevelopments.com',
  address: {
    street: '17625 El Camino Real, Suite 240',
    city: 'Houston',
    state: 'TX',
    zip: '77058',
  },
  /** The counties the company lists with the Texas Association of Builders. */
  counties: [
    'Austin',
    'Brazoria',
    'Colorado',
    'Fort Bend',
    'Galveston',
    'Harris',
    'Liberty',
    'Matagorda',
    'Montgomery',
    'Waller',
    'Wharton',
  ],
  /** The Google rating, with the date it was read. */
  rating: { value: '5.0', count: 15, checked: '2026-12-21' },
  social: {
    facebook: 'https://www.facebook.com/IronsideConcrete/',
    instagram: 'https://www.instagram.com/ironsideconcrete',
  },
};

/** The company's own claim, published as "over 35 years of industry experience". */
export const YEARS_OF_EXPERIENCE = 35;

export const phoneHref = `tel:+1${company.phone.replace(/\D/g, '')}`;

export const addressLine = `${company.address.street}, ${company.address.city}, ${company.address.state}\u00a0${company.address.zip}`;

export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Ironside Developments Concrete & Construction, ${addressLine}`
)}`;

/** What the company promises on every job, in its own published terms. */
export const standards = [
  {
    title: 'A senior team member on every job',
    body: 'One of our senior people personally oversees your project from start to finish and holds it to your specifications.',
  },
  {
    title: 'American-made steel',
    body: 'The steel inside the concrete is made in the United States.',
  },
  {
    title: 'Ready-mix from certified plants',
    body: 'Our concrete comes from state-certified ready-mix facilities.',
  },
  {
    title: 'Insured, bonded and registered',
    body: 'We are fully insured and bonded, and registered with multiple municipalities across Greater Houston.',
  },
];

export const YEARS_OF_EXPERIENCE = 35;
