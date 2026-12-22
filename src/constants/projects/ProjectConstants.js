// Captions say what the photo shows. Name a place or a customer only when the company does.
export const homeProjects = [
  {
    photo: 'river-oaks-driveway',
    title: 'River Oaks driveway',
    body: 'Large concrete panels with artificial turf set in the joints.',
    alt: 'A driveway of large concrete squares divided by lines of green turf, seen from above',
  },
  {
    photo: 'crew-pour',
    title: 'Foundation pour',
    body: 'A pump truck feeds the slab while the crew works the forms.',
    alt: 'Three crew members in yellow Ironside shirts pouring a foundation beside a pump truck',
  },
  {
    photo: 'house-footing',
    title: 'House foundation',
    body: 'Formed walls laid out to the shape of the house.',
    alt: 'The outline of a house foundation in new concrete, seen from above',
  },
  {
    photo: 'bayou-vista-patio',
    title: 'Bayou Vista patio',
    body: 'Waterfront concrete with black stone between the panels.',
    alt: 'A concrete patio with black stone borders beside a canal and a red railed deck',
  },
];

export const siteProjects = [
  {
    photo: 'dusk-pour',
    title: 'Pour at dusk',
    body: 'Two pump trucks placing one large slab.',
    alt: 'Two concrete pump trucks reaching over a wide wet slab at sunset',
  },
  {
    photo: 'industrial-forms',
    title: 'Plant foundation',
    body: 'Forms and rebar tied in place beside operating equipment.',
    alt: 'Wooden forms around a rebar grid inside an industrial plant, with a crew in hard hats',
  },
  {
    photo: 'power-trowel',
    title: 'Slab finishing',
    body: 'A ride-on trowel brings a fresh slab to a smooth finish.',
    alt: 'A crew member riding a power trowel across a wet concrete slab',
  },
  {
    photo: 'tear-out',
    title: 'Tear-out at a loading dock',
    body: 'Old concrete broken up in front of the dock doors.',
    alt: 'A skid steer breaking up concrete in front of a warehouse loading dock',
  },
  {
    photo: 'drilled-piers',
    title: 'Piers with anchor bolts',
    body: 'A straight run of round piers with the bolts set.',
    alt: 'A line of round concrete piers with anchor bolts running toward storage silos',
  },
  {
    photo: 'rebar-grid',
    title: 'Slab ready to pour',
    body: 'Rebar tied and forms set across a full building pad.',
    alt: 'A wide rebar grid inside wooden forms on a cleared lot',
  },
  {
    photo: 'tank-terminal',
    title: 'Coastal tank terminal',
    body: 'Storage tanks and pipe racks at a waterfront site.',
    alt: 'White domed storage tanks at a coastal terminal, seen from the air',
  },
  {
    photo: 'tank-rings',
    title: 'Tank rings on the water',
    body: 'Open rings and domed tanks across a waterfront site, seen from the air.',
    alt: 'Open round tank rings and domed storage tanks on a wide site between two stretches of water',
  },
];

const jobs = [...homeProjects, ...siteProjects];

// Smallest to largest: `wide` and `phone` are the drawn width as a share of the window. The 640 px
// originals come first because they go soft any larger. The crew photo closes the page instead.
// `job` is the matching choice in the estimate form's job list, word for word.
export const exhibition = [
  { photo: 'bayou-vista-patio', wide: 26, phone: 64, job: 'Patio' },
  { photo: 'house-footing', wide: 30, phone: 40, job: 'Foundation or house pad' },
  { photo: 'drilled-piers', wide: 32, phone: 46, job: 'Commercial or industrial' },
  { photo: 'industrial-forms', wide: 40, phone: 72, job: 'Commercial or industrial' },
  { photo: 'tear-out', wide: 46, phone: 78, job: 'Repair or replacement' },
  { photo: 'power-trowel', wide: 58, phone: 84, job: 'Commercial or industrial' },
  { photo: 'dusk-pour', wide: 66, phone: 88, job: 'Commercial or industrial' },
  { photo: 'tank-terminal', wide: 72, phone: 92, job: 'Commercial or industrial' },
  { photo: 'river-oaks-driveway', wide: 82, phone: 96, job: 'Driveway' },
  { photo: 'rebar-grid', wide: 92, phone: 100, job: 'Commercial or industrial' },
  { photo: 'tank-rings', wide: 100, phone: 100, job: 'Commercial or industrial' },
].map((place) => ({ ...jobs.find((job) => job.photo === place.photo), ...place }));
