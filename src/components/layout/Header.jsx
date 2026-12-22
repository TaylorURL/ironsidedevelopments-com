import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { navLinks } from '../../constants/routes/RouteConstants';
import Logo from './Logo';

const deskLink = ({ isActive }) =>
  `inline-flex min-h-control items-center border-b-2 font-semibold text-ink transition-colors duration-150 ${
    isActive ? 'border-brass' : 'border-transparent hover:border-line'
  }`;

const phoneLink = ({ isActive }) =>
  `flex min-h-[3.5rem] items-center border-b border-line text-xl font-semibold text-ink ${
    isActive ? 'underline decoration-brass decoration-2 underline-offset-[6px]' : ''
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 h-header border-b border-line bg-paper">
      <div className="page flex h-full items-center justify-between gap-6">
        <Link to="/" onClick={close} className="shrink-0">
          <Logo className="w-32 lg:w-40" />
        </Link>

        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={deskLink}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a href={phoneHref} className="btn btn-ink hidden tabular-nums lg:inline-flex">
          <Phone size={iconSize.text} aria-hidden="true" />
          {company.phone}
        </a>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="phone-menu"
          onClick={() => setOpen((current) => !current)}
          className="-mr-2 inline-flex min-h-control items-center gap-2 px-2 font-semibold text-ink lg:hidden"
        >
          {open ? (
            <X size={iconSize.large} aria-hidden="true" />
          ) : (
            <Menu size={iconSize.large} aria-hidden="true" />
          )}
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id="phone-menu"
        aria-label="Phone menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height)-var(--rail-height))] overflow-y-auto border-b border-line bg-paper lg:hidden"
      >
        <div className="page pb-6 pt-2">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={close} className={phoneLink}>
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
