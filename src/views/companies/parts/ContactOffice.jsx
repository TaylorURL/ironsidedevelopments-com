import { company, mapHref } from '../../../constants/companies/CompanyConstants';

const { street, city, state, zip } = company.address;
const [road, suite] = street.split(', ');

const after = [
  'We get back to you about the job.',
  'The estimate costs you nothing.',
  'If we do the work, one of our senior people oversees it from start to finish.',
];

/** Where the office is, the email address, and what follows a request. */
export default function ContactOffice() {
  return (
    <section className="on-dark bg-night-raised">
      <div className="page grid gap-14 py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-24">
        <div>
          <h2 className="font-sans text-xl font-semibold">Our office</h2>
          <address className="mt-4 font-display text-[min(2.75rem,10.2vw)] font-semibold not-italic leading-[1.02] text-white sm:text-6xl lg:text-[min(5.1vw,4.5rem)]">
            {road}
            <br />
            {suite}
            <br />
            {city}, {state} {zip}
          </address>
          <a href={mapHref} className="text-link mt-5 text-lg text-white">
            Get directions
          </a>
        </div>
        <div className="flex flex-col justify-between gap-12">
          <div>
            <h2 className="font-sans text-xl font-semibold">After you write</h2>
            <ol className="mt-4 flex flex-col gap-4 text-xl leading-snug text-white">
              {after.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-sans text-xl font-semibold">Email</h2>
            <a
              href={`mailto:${company.email}`}
              className="mt-1 inline-flex min-h-control items-center font-display text-[min(1.7rem,6.4vw)] font-semibold text-white decoration-brass decoration-2 underline-offset-[6px] hover:underline sm:text-[2.25rem] lg:text-[min(2.6vw,2.25rem)]"
            >
              {company.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
