/** The company's six published lines of work. `crop` and `phoneCrop` place the photo in its frame. */
export const services = [
  {
    slug: 'residential',
    name: 'Residential Concrete',
    summary: 'Driveways, patios, sidewalks, foundations, garage slabs and repairs.',
    photo: 'crew-forms',
    phoneCrop: '50% 5%',
    crop: '50% 10%',
    to: '/residential',
  },
  {
    slug: 'specialty',
    name: 'Architectural and Specialty Concrete',
    summary: 'Paneled driveways and patios with turf or stone set between the sections.',
    photo: 'turf-joints',
    to: '/residential#specialty',
  },
  {
    slug: 'commercial',
    name: 'Commercial Concrete',
    summary: 'Building slabs, foundations, tear-outs and repairs for businesses.',
    photo: 'tear-out',
    to: '/commercial#commercial',
  },
  {
    slug: 'industrial',
    name: 'Industrial Concrete',
    summary: 'Foundations and piers for plants and working facilities.',
    photo: 'industrial-forms',
    to: '/commercial#industrial',
  },
  {
    slug: 'civil',
    name: 'Dirt Work and Civil Construction',
    summary: 'Pads and site work, so the ground is ready before the forms go up.',
    photo: 'tank-terminal',
    to: '/commercial#civil',
  },
  {
    slug: 'municipal',
    name: 'Municipal and Utility',
    summary: 'Concrete for cities, districts and utilities.',
    photo: 'dusk-pour',
    phoneCrop: '50% 62%',
    crop: '30% 80%',
    to: '/commercial#municipal',
  },
];

/** Work for homeowners. */
export const homeJobs = [
  {
    slug: 'driveways',
    name: 'Driveways',
    body: 'New driveways, full replacements and extensions when you need room for one more truck.',
  },
  {
    slug: 'patios',
    name: 'Patios',
    body: 'Backyard and waterfront patios, poured to fit the house and the yard.',
  },
  {
    slug: 'foundations',
    name: 'Foundations and house pads',
    body: 'The pad and the foundation for a custom home, from the dirt work to the finished slab.',
  },
  {
    slug: 'garages',
    name: 'Garage and shop slabs',
    body: 'Slabs for garages, shops and metal buildings.',
  },
  {
    slug: 'sidewalks',
    name: 'Sidewalks',
    body: 'Walks poured on their own or along with the driveway.',
  },
  {
    slug: 'repairs',
    name: 'Repairs and replacements',
    body: 'Broken sections, damaged pillars and other concrete that has seen better days.',
  },
];

/** Work for builders, businesses, plants and public owners. */
export const siteJobs = [
  {
    slug: 'commercial',
    name: 'Commercial concrete',
    body: 'Building slabs, foundations, and tear-out and replacement for businesses. When a repair has to happen around your hours, tell us and we will plan the pour for it.',
    photo: 'trowel-rider',
    alt: 'A crew member riding a power trowel across a wet concrete slab',
  },
  {
    slug: 'industrial',
    name: 'Industrial concrete',
    body: 'Formed foundations, heavy rebar and anchor-bolted piers, built inside working plants and beside operating equipment.',
    photo: 'drilled-piers',
    alt: 'A line of round concrete piers with anchor bolts running toward storage silos',
  },
  {
    slug: 'civil',
    name: 'Dirt work and civil construction',
    body: 'Pads and site work ahead of the concrete, so one contractor answers for the ground and the slab on top of it.',
    photo: 'rebar-grid',
    alt: 'A wide rebar grid inside wooden forms on a cleared lot',
  },
  {
    slug: 'municipal',
    name: 'Municipal and utility',
    body: 'Concrete for cities, districts and utilities. We are already registered with multiple municipalities across Greater Houston.',
    photo: 'dusk-pour',
    alt: 'A crew in hard hats standing in a wet slab between bundles of conduit, lit by work lights',
  },
];
