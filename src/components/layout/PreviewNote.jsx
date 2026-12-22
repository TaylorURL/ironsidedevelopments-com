import { company, indexable } from '../../constants/companies/CompanyConstants';

// Tells anyone sent the link that the page is not the company's own site.
// Turning indexing on removes it, so it can never outlive the preview.
export default function PreviewNote() {
  if (indexable) return null;
  return (
    <aside
      aria-label="Website preview"
      className="on-dark bg-night px-5 py-2 text-balance text-center text-[0.8125rem] leading-snug text-night-body sm:text-sm"
    >
      Website preview designed by{' '}
      <a
        href="https://www.taylorurl.com"
        className="font-semibold text-white underline underline-offset-4"
      >
        TaylorURL
      </a>{' '}
      for {company.name}
    </aside>
  );
}
