import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';

/** The two ways to ask for a price, for dark grounds. */
export default function EstimateAsks({ className = '' }) {
  return (
    <div className={`gap-3 ${className}`}>
      <Link to="/contact#estimate" className="btn btn-vis">
        Get a Free Estimate
      </Link>
      <a href={phoneHref} className="btn btn-line-light tabular-nums">
        <Phone size={iconSize.text} aria-hidden="true" />
        {company.phone}
      </a>
    </div>
  );
}
