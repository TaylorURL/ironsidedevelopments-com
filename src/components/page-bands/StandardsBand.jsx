import { standards } from '../../constants/companies/CompanyConstants';

/** What comes with every job, set inside the open box of the company's logo. */
export default function StandardsBand() {
  return (
    <section className="band">
      <div className="page">
        <div className="bracket mt-4 px-6 pb-10 sm:px-10 lg:px-14 lg:pb-14">
          <div className="bracket-top -mx-6 sm:-mx-10 lg:-mx-14">
            <h2 className="h-section max-w-[70vw] text-center">On every job</h2>
          </div>
          <dl className="mt-6 grid gap-x-14 gap-y-9 md:grid-cols-2">
            {standards.map((standard) => (
              <div key={standard.title}>
                <dt className="text-xl font-bold text-ink">{standard.title}</dt>
                <dd className="mt-2 leading-relaxed">{standard.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
