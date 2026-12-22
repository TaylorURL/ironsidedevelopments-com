import { company, mapHref } from '../../../constants/companies/CompanyConstants';

const { street, city, state, zip } = company.address;
const [road, suite] = street.split(', ');

const expected = [
  'The estimate costs you nothing.',
  'If we do the work, one of our senior people oversees it from start to finish.',
];

/** Where the office is, the email address, and what follows a request, in one row on a wide screen. */
export default function ContactOffice() {
  return (
    <section className="on-dark relative bg-night-raised">
      <div className="page grid gap-12 py-14 lg:grid-cols-[1.25fr_1.25fr_1fr] lg:gap-[4vw] lg:py-20">
        <div>
          <h2 className="font-sans text-lg font-semibold">Our office</h2>
          <address className="mt-3 font-display text-[min(2.5rem,9.6vw)] font-semibold not-italic leading-[1.05] text-white lg:text-[min(2.9vw,2.75rem)]">
            {road}
            <br />
            {suite}
            <br />
            {city}, {state} {zip}
          </address>
          <a href={mapHref} className="text-link mt-3 text-white">
            Get directions
          </a>
        </div>
        <div>
          <h2 className="font-sans text-lg font-semibold">Email</h2>
          <a
            href={`mailto:${company.email}`}
            className="mt-1 inline-flex min-h-control items-center font-display text-[min(1.9rem,6.2vw)] font-semibold text-white underline decoration-brass decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-white lg:text-[min(2.3vw,2.25rem)]"
          >
            {company.email}
          </a>
        </div>
        <div>
          <h2 className="font-sans text-lg font-semibold">What to expect</h2>
          <ul className="mt-3 flex flex-col gap-3 text-lg leading-snug">
            {expected.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
