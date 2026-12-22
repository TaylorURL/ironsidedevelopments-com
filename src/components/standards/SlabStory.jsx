import { standards } from '../../constants/companies/CompanyConstants';
import Photo from '../photos/Photo';

const [oversight, steelStandard, mixStandard, paperwork] = standards;

// Drawing order, back to front. Files that share a layer travel together.
const parts = [
  { file: 'ground', layer: 'ground' },
  { file: 'forms-shadow', layer: 'forms-shadow' },
  { file: 'forms-back', layer: 'forms' },
  { file: 'steel-shadow', layer: 'steel-shadow' },
  { file: 'steel', layer: 'steel' },
  { file: 'ground-front', layer: 'ground' },
  { file: 'mix', layer: 'mix' },
  { file: 'finish', layer: 'finish' },
  { file: 'level', layer: 'level' },
  { file: 'forms-front', layer: 'forms' },
];

// Where each name sits and where its line ends, as percentages of the drawing.
const labels = [
  { layer: 'finish', text: 'Finish', left: 40, top: 1.8, bottom: 17.1 },
  { layer: 'mix', text: 'Ready-mix', left: 53.5, top: 7.7, bottom: 25.2 },
  { layer: 'steel', text: 'Steel', left: 69.6, top: 15.3, bottom: 33.3 },
  { layer: 'forms', text: 'Forms', left: 80, top: 20.2, bottom: 32.9 },
];

const steps = [
  {
    title: 'Ground and forms',
    body: 'Pads and site work come first, so the ground is ready before the forms go up. The wooden forms then set the outline of the slab.',
    photo: 'house-footing',
    alt: 'The outline of a house foundation in new concrete, seen from above',
  },
  {
    title: steelStandard.title,
    body: `Rebar is tied in a grid inside the forms. ${steelStandard.body}`,
    photo: 'rebar-grid',
    alt: 'A wide rebar grid inside wooden forms on a cleared lot',
  },
  {
    title: mixStandard.title,
    body: `${mixStandard.body} Once it is placed, the crew brings the fresh slab to a smooth finish.`,
    photo: 'crew-pour',
    alt: 'Three crew members in yellow Ironside shirts pouring a foundation beside a pump truck',
  },
  { title: oversight.title, body: oversight.body, closing: paperwork },
];

// The word joiner keeps a hyphenated word on one line.
const joined = (text) => text.replaceAll('-', '-\u2060');

/** The standards told as one slab: its layers land one by one as the words beside it scroll. */
export default function SlabStory() {
  return (
    <section className="slab-story on-dark">
      <h2 className="slab-heading">On every job</h2>
      <div className="slab-stage">
        <div className="slab-drawing">
          {parts.map((part, index) => (
            <img
              key={part.file}
              src={`/slab/${part.file}.svg`}
              width="1840"
              height="1380"
              loading="lazy"
              alt={
                index === 0
                  ? 'Cutaway of a concrete slab: prepared ground, wooden forms, a tied steel grid, wet concrete and the finished surface with a level on it'
                  : ''
              }
              className={`slab-layer slab-${part.layer}`}
            />
          ))}
          <div aria-hidden="true">
            {labels.map((label) => (
              <span
                key={label.layer}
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
      <ol className="slab-steps">
        {steps.map((step) => (
          <li key={step.title} className="slab-step">
            <h3>{joined(step.title)}</h3>
            <p>{step.body}</p>
            {step.photo && (
              <Photo
                name={step.photo}
                alt={step.alt}
                sizes="(min-width: 1024px) 448px, 100vw"
                className="slab-proof"
              />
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
