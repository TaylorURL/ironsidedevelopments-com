import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';

/** The closing ask on every page that is not the contact page. */
export default function EstimateBand({
  title = 'Tell us what you want poured',
  body = 'Estimates are free. Call, or send the address and a few details and we will get back to you.',
}) {
  return (
    <section className="bg-vis">
      <div className="page flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-20">
        <div>
          <h2 className="h-section">{title}</h2>
          <p className="lead mt-4 max-w-[48ch] text-ink">{body}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link to="/contact#estimate" className="btn btn-ink">
            Get a Free Estimate
          </Link>
          <a href={phoneHref} className="btn btn-line tabular-nums">
            <Phone size={iconSize.text} aria-hidden="true" />
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
