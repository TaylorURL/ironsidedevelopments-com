// The policy must match what the code does. Describe any new tracker, form backend, map or widget here in the same change.
import PageHeader from '../../components/page-bands/PageHeader';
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
    <>
      <PageHeader title="Privacy" />
      <div className="page flex flex-col gap-10 py-16 lg:py-20">
        {sections.map((section) => (
          <section key={section.title} className="max-w-prose">
            <h2 className="font-sans text-xl font-bold">{section.title}</h2>
            <p className="mt-2 leading-relaxed">{section.body}</p>
          </section>
        ))}
        <p className="max-w-prose leading-relaxed">
          Questions go to{' '}
          <a href={`mailto:${company.email}`} className="text-link text-ink">
            {company.email}
          </a>
          .
        </p>
      </div>
    </>
  );
}
