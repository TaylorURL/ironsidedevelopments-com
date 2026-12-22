import OpenBox from '../layout/OpenBox';
import Photo from '../photos/Photo';
import EstimateAsks from './EstimateAsks';

const SHIRT = 'crew-shirt';
const SHIRT_ALT =
  "The back of a crew member's yellow shirt, printed with the Ironside logo and 713-701-9015";

/** Splits a title for the box: enough opening words to fill the gap in its top edge, then the rest. */
function splitTitle(title) {
  const words = title.split(' ');
  let count = 1;
  while (count < words.length - 1 && words.slice(0, count).join(' ').length < 6) count += 1;
  return [words.slice(0, count).join(' '), words.slice(count).join(' ')];
}

/** The closing ask, last on a page. `photo` is a name from PhotoConstants; `alt` describes it. */
export default function EstimateBand({
  title = 'Tell us what you want poured',
  text = 'Estimates are free. Call, or send the address and a few details and we will get back to you.',
  photo = SHIRT,
  alt = photo === SHIRT ? SHIRT_ALT : '',
}) {
  const [label, rest] = splitTitle(title);
  const labelSize =
    label.length > 9
      ? 'text-[3.75rem] lg:text-[min(6.4vw,6rem)]'
      : 'text-[5rem] lg:text-[min(8.6vw,8rem)]';

  return (
    <section className="on-dark relative overflow-hidden bg-night text-night-body lg:flex lg:min-h-[52rem] lg:items-center">
      <Photo
        name={photo}
        alt={alt}
        sizes="(min-width: 1024px) 80vw, 130vw"
        className="close-photo"
      />
      <div className="page relative py-14 lg:py-24">
        <div className="lg:w-[46%]">
          <h2>
            <OpenBox
              as="span"
              label={label}
              labelClass={`block leading-[0.95] ${labelSize}`}
              bodyClass="px-3 pb-6 text-[2.9rem] leading-[0.95] lg:pb-9 lg:text-[min(6vw,5.5rem)]"
            >
              {rest}
            </OpenBox>
          </h2>
          <p className="mx-auto mt-7 max-w-[48ch] text-center text-lg leading-relaxed">{text}</p>
          <EstimateAsks className="mt-7 flex flex-col justify-center sm:flex-row" />
        </div>
      </div>
    </section>
  );
}
