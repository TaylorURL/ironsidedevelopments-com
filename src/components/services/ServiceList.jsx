import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { services } from '../../constants/services/ServiceConstants';

/** The six lines of work as full-width rows, each a link to where it is described. */
export default function ServiceList() {
  return (
    <ul className="border-t border-ink">
      {services.map((service) => (
        <li key={service.slug} className="border-b border-ink">
          <Link
            to={service.to}
            className="group grid items-center gap-x-8 gap-y-1 py-6 md:grid-cols-[1fr_1.1fr_auto]"
          >
            <h3 className="font-display text-2xl leading-tight sm:text-[1.75rem]">
              {service.name}
            </h3>
            <p className="text-ink-body">{service.summary}</p>
            <ArrowRight
              size={iconSize.large}
              aria-hidden="true"
              className="hidden text-ink transition-transform duration-200 group-hover:translate-x-1.5 md:block"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
