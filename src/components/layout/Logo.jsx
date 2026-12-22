import { company } from '../../constants/companies/CompanyConstants';

/** The company's own drawing. `light` is the cut with white lettering, for dark grounds. */
export default function Logo({ light = false, className = 'w-36' }) {
  return (
    <img
      src={light ? '/brand/logo-light.webp' : '/brand/logo.webp'}
      width="576"
      height="190"
      alt={company.name}
      className={`h-auto ${className}`}
    />
  );
}
