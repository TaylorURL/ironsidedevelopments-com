import OpenBox from '../../../components/layout/OpenBox';
import { standards } from '../../../constants/companies/CompanyConstants';

/** What a project manager checks before asking for a number. */
export default function BondFacts() {
  return (
    <section className="on-dark">
      <div className="page grid gap-12 pb-20 pt-8 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:pb-32 lg:pt-10">
        <h2 className="self-center">
          <OpenBox
            as="span"
            label="Insured, bonded"
            labelClass="block text-[2.7rem] leading-none sm:text-[4.5rem] lg:text-[min(6.1vw,5.5rem)]"
            bodyClass="px-4 pb-8 pt-1 text-[1.9rem] leading-[1.05] sm:text-[3rem] lg:px-10 lg:pb-12 lg:text-[min(3.75vw,3.4rem)]"
          >
            and registered with multiple municipalities across Greater Houston
          </OpenBox>
        </h2>
        <dl className="divide-y divide-night-line border-y border-night-line">
          {standards.slice(0, 3).map((standard) => (
            <div key={standard.title} className="py-5">
              <dt className="text-lg font-semibold text-white">{standard.title}</dt>
              <dd className="mt-1.5 leading-relaxed">{standard.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
