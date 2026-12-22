import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

/** `job` is an option of the estimate form's job list, word for word, so the form opens on it. `light` is for concrete grounds. */
export default function JobEstimateLink({ job, light = false, className = '', children }) {
  return (
    <Link
      to={`/contact?job=${encodeURIComponent(job)}#estimate`}
      className={`text-link group ${light ? 'text-ink !decoration-ink-line hover:!decoration-ink' : 'text-white'} ${className}`}
    >
      {children}
      <ArrowRight
        size={iconSize.text}
        aria-hidden="true"
        className="transition-transform duration-150 group-hover:translate-x-1"
      />
    </Link>
  );
}
