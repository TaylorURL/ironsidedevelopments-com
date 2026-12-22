import { company } from '../../constants/companies/CompanyConstants';

/** The company's own drawing, with white lettering for the dark grounds it sits on. */
export default function Logo({ className }) {
  return (
    <img
      src="/brand/logo-light.webp"
      width="576"
      height="190"
      alt={company.name}
      className={`h-auto ${className}`}
    />
  );
}
