import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  addressLine,
  company,
  mapHref,
  phoneHref,
} from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { navLinks, photoTopPaths } from '../../constants/routes/RouteConstants';
import { useScrolled } from '../../hooks/layout/useScrolled';
import Logo from './Logo';

const deskLink = ({ isActive }) =>
  `inline-flex min-h-control items-center whitespace-nowrap border-b-2 font-semibold text-white transition-colors duration-150 ${
    isActive ? 'border-brass' : 'border-transparent hover:border-white/60'
  }`;

const phoneLink = ({ isActive }) =>
  `flex min-h-[4rem] items-center border-b border-night-line font-display text-[2rem] font-semibold ${
    isActive ? 'text-brass' : 'text-white'
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  const scrolled = useScrolled(8);
  const close = () => setOpen(false);
  // A trailing slash reaches the same page, so it must reach the same header.
  const overPhoto = photoTopPaths.includes(pathname.replace(/(.)\/$/, '$1'));
  const clear = overPhoto && !scrolled && !open;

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
    <header
      className={`site-header on-dark sticky top-0 z-40 h-header ${clear ? 'is-clear' : 'bg-night'}`}
    >
      <div className="page flex h-full items-center justify-between gap-6 lg:px-gutter">
        <Link to="/" onClick={close} className="shrink-0">
          <Logo className="w-32 lg:w-36 xl:w-40" />
        </Link>

        <nav aria-label="Main" className="hidden gap-5 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={deskLink}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-7">
          {/* Hidden, never removed: its space keeps the menu from moving under the pointer. */}
          <Link
            to="/contact#estimate"
            className={`btn btn-vis min-h-[2.75rem] px-5 ${clear ? 'invisible' : ''}`}
          >
            Free Estimate
          </Link>
          <a
            href={phoneHref}
            className="inline-flex min-h-control items-center gap-2.5 font-semibold tabular-nums xl:text-lg text-white underline-offset-[6px] hover:underline"
          >
            <Phone size={iconSize.text} aria-hidden="true" />
            {company.phone}
          </a>
        </div>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="phone-menu"
          onClick={() => setOpen((current) => !current)}
          className="-mr-2 inline-flex min-h-control items-center gap-2 px-2 font-semibold text-white lg:hidden"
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
        className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header-height)-var(--rail-height))] overflow-y-auto bg-night lg:hidden"
      >
        {/* The extra foot keeps the last line above the action rail while the preview note is on screen. */}
        <div className="page flex min-h-full flex-col pb-24 pt-4">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={close} className={phoneLink}>
              {link.label}
            </NavLink>
          ))}
          <address className="flex flex-col items-start gap-1 pt-8 not-italic text-night-body">
            <a
              href={phoneHref}
              className="inline-flex min-h-control items-center font-display text-[2rem] font-semibold text-white"
            >
              {company.phone}
            </a>
            <a href={mapHref} className="inline-flex min-h-control items-center">
              {addressLine}
            </a>
          </address>
        </div>
      </nav>
    </header>
  );
}
