import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { phoneHref } from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';

/** Call and estimate, pinned to the bottom of the screen on phones and tablets. */
export default function ActionRail() {
  return (
    <nav aria-label="Call or get an estimate" className="action-rail on-dark">
      <div className="page grid grid-cols-2 gap-3 py-2">
        <a href={phoneHref} className="btn btn-line-light">
          <Phone size={iconSize.text} aria-hidden="true" />
          Call
        </a>
        <Link to="/contact#estimate" className="btn btn-vis">
          Free Estimate
        </Link>
      </div>
    </nav>
  );
}
