// The policy must match what the code does. Describe any new tracker, form backend, map or widget here in the same change.
import { company } from '../../constants/companies/CompanyConstants';
import { useSEO } from '../../hooks/seo/useSEO';

export const metadata = {
  title: 'Privacy: What This Website Stores and Sends',
  description:
    'The estimate form opens your own email app, an error reporter tells us when a page breaks, and there are no analytics or advertising scripts on this site.',
  path: '/privacy',
};

const sections = [
  {
    title: 'The estimate form',
    body: 'The form writes an email and opens it in your own email app. Nothing you type is sent until you press send there, and this website keeps no copy.',
  },
  {
    title: 'Email you send us',
    body: 'We use what you send to answer you, price your job and do the work.',
  },
  {
    title: 'When a page breaks',
    body: 'An error reporter sends the error, the page address and your browser version so it can be fixed. It does not include anything you typed into the form.',
  },
  {
    title: 'Hosting',
    body: 'The company that hosts this website keeps standard request logs, which include IP addresses. Fonts and photos are served from this website, so no other company is contacted when you open a page.',
  },
  {
    title: 'Tracking',
    body: 'There are no analytics, advertising scripts or tracking cookies.',
  },
];

export default function PrivacyView() {
  useSEO(metadata);

  return (
    <article className="on-dark bg-night text-night-body">
      <div className="page py-14 lg:py-24">
        <h1 className="text-[5rem] leading-[0.9] sm:text-[8rem] lg:text-[11rem]">Privacy</h1>
        <div className="mt-12 lg:mt-20">
          {sections.map((section) => (
            <section
              key={section.title}
              className="grid gap-x-16 gap-y-3 border-t border-night-line py-9 lg:grid-cols-[1fr_1.5fr] lg:py-12"
            >
              <h2 className="text-[2rem] leading-[1.05] lg:text-[2.75rem]">{section.title}</h2>
              <p className="max-w-[58ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
          <section className="grid gap-x-16 gap-y-3 border-t border-night-line pt-9 lg:grid-cols-[1fr_1.5fr] lg:pt-12">
            <h2 className="text-[2rem] leading-[1.05] lg:text-[2.75rem]">Questions</h2>
            <p className="text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
              Send them to{' '}
              <a
                href={`mailto:${company.email}`}
                className="font-semibold text-white underline decoration-brass decoration-2 underline-offset-[6px] hover:decoration-current"
              >
                {company.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
