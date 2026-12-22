import { company, indexable } from '../../constants/companies/CompanyConstants';

// Tells anyone sent the link that the page is not the company's own site.
// Turning indexing on removes it, so it can never outlive the preview.
export default function PreviewNote() {
  if (indexable) return null;
  return (
    <aside
      aria-label="Website preview"
      className="on-dark bg-night px-5 py-2 text-center text-sm text-night-body"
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
