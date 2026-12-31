import Photo from '../../../components/photos/Photo';
import { standards } from '../../../constants/companies/CompanyConstants';
import { useStepsReached } from '../../../hooks/standards/useStepsReached';

const [oversight, steelStandard, mixStandard, paperwork] = standards;

// Drawing order, back to front. Files that share a layer travel together, and land with step `lands`.
const parts = [
  { file: 'ground', layer: 'ground' },
  { file: 'forms-shadow', layer: 'forms-shadow', lands: 1 },
  { file: 'forms-back', layer: 'forms', lands: 1 },
  { file: 'steel-shadow', layer: 'steel-shadow', lands: 2 },
  { file: 'steel', layer: 'steel', lands: 2 },
  { file: 'ground-front', layer: 'ground' },
  { file: 'mix', layer: 'mix', lands: 3 },
  { file: 'finish', layer: 'finish', lands: 3 },
  { file: 'level', layer: 'level', lands: 4 },
  { file: 'forms-front', layer: 'forms', lands: 1 },
];

// Where each name sits and where its line ends, as percentages of the drawing.
const labels = [
  { layer: 'finish', lands: 3, text: 'Finish', left: 40, top: 1.8, bottom: 17.1 },
  { layer: 'mix', lands: 3, text: 'Ready-mix', left: 53.5, top: 7.7, bottom: 25.2 },
  { layer: 'steel', lands: 2, text: 'Steel', left: 69.6, top: 15.3, bottom: 33.3 },
  { layer: 'forms', lands: 1, text: 'Forms', left: 80, top: 20.2, bottom: 32.9 },
];

const steps = [
  {
    title: 'Ground and forms',
    body: 'A slab starts with level ground. Wooden forms go up around the edge and hold the wet concrete to its shape.',
    photo: 'house-footing',
    alt: 'The outline of a house foundation in new concrete, seen from above',
    caption: 'A house foundation, formed to the shape of the house.',
  },
  {
    title: steelStandard.title,
    body: `Rebar is tied in a grid inside the forms before the pour. ${steelStandard.body}`,
    photo: 'industrial-forms',
    alt: 'Wooden forms around a rebar grid inside an industrial plant, with a crew in hard hats',
    caption: 'Forms and rebar tied in place for a plant foundation.',
  },
  {
    title: mixStandard.title,
    body: `${mixStandard.body} It is poured over the steel, leveled off and worked smooth.`,
    photo: 'dusk-slab',
    alt: "A pump truck's boom reaching over a wide wet slab at sunset",
    caption: 'A pump boom placing concrete on a large slab.',
  },
  { title: oversight.title, body: oversight.body, closing: paperwork },
];

// The word joiner keeps a hyphenated word on one line.
const joined = (text) => text.replaceAll('-', '-\u2060');

/** How a slab is built, with the company's standards where they apply. Its layers land as their steps scroll up. */
export default function SlabStory() {
  const [list, reached] = useStepsReached(0.3);
  const waits = ({ lands }) => (reached !== null && lands > reached) || undefined;

  return (
    <section className="slab-story on-dark">
      <h2 className="slab-heading">How a slab goes together</h2>
      <div className="slab-stage">
        <div className="slab-drawing">
          {parts.map((part, index) => (
            <picture key={part.file}>
              <source media="(max-width: 1023px)" srcSet={`/slab/${part.file}.webp`} />
              <img
                src={`/slab/${part.file}.svg`}
                width="1840"
                height="1380"
                loading="lazy"
                alt={
                  index === 0
                    ? 'Cutaway of a concrete slab: prepared ground, wooden forms, a tied steel grid, wet concrete and the finished surface with a level on it'
                    : ''
                }
                data-waiting={waits(part)}
                className={`slab-layer slab-${part.layer}`}
              />
            </picture>
          ))}
          <div aria-hidden="true">
            {labels.map((label) => (
              <span
                key={label.layer}
                data-waiting={waits(label)}
                className={`slab-label slab-label-${label.layer}`}
                style={{
                  left: `${label.left}%`,
                  top: `${label.top}%`,
                  height: `${label.bottom - label.top}%`,
                }}
              >
                {label.text}
              </span>
            ))}
          </div>
        </div>
      </div>
      <ol ref={list} className="slab-steps">
        {steps.map((step) => (
          <li key={step.title} className="slab-step">
            <h3>{joined(step.title)}</h3>
            <p>{step.body}</p>
            {step.photo && (
              <figure>
                <Photo
                  name={step.photo}
                  alt={step.alt}
                  sizes="(min-width: 1024px) 448px, 100vw"
                  className="slab-proof"
                />
                <figcaption className="slab-caption">{step.caption}</figcaption>
              </figure>
            )}
            {step.closing && (
              <div className="slab-closing">
                <h3>{step.closing.title}</h3>
                <p>{step.closing.body}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
