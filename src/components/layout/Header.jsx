import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import {
  addressLine,
  company,
  mapHref,
  phoneHref,
} from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { navLinks } from '../../constants/routes/RouteConstants';
import Logo from './Logo';

/** The bar at the top of every page. On phones its links open as a full screen under it. */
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
    // Hidden on a wide window, where nothing could close it.
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setOpen(false);
    const { style } = document.body;
    style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    wide.addEventListener('change', onWide);
    return () => {
      style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className="on-dark sticky top-0 z-40 h-header border-b border-night-line bg-night">
      <div className="flex h-full items-center justify-between pl-gutter">
        <Link to="/" onClick={close} className="shrink-0">
          <Logo className="w-32 lg:w-36 xl:w-44" />
        </Link>

        <div className="hidden h-full items-center lg:flex">
          <nav aria-label="Main" className="flex h-full gap-5 xl:gap-9 xl:text-[1.0625rem]">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className="bar-link">
                {link.label}
              </NavLink>
            ))}
          </nav>
          <a
            href={phoneHref}
            className="ml-5 inline-flex min-h-control items-center gap-2.5 whitespace-nowrap border-l border-night-line pl-5 font-semibold tabular-nums text-white underline-offset-[6px] hover:underline xl:ml-9 xl:pl-9 xl:text-[1.0625rem]"
          >
            <Phone size={iconSize.text} aria-hidden="true" className="hidden xl:block" />
            {company.phone}
          </a>
          <Link
            to="/contact#estimate"
            className="ml-5 flex h-full items-center whitespace-nowrap bg-vis px-5 font-bold text-ink transition-colors duration-150 -outline-offset-8 hover:bg-vis-hover focus-visible:outline-ink xl:ml-9 xl:px-9 xl:text-[1.0625rem]"
          >
            Free Estimate
          </Link>
        </div>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="phone-menu"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex h-full items-center gap-2.5 border-l border-night-line px-5 font-semibold text-white -outline-offset-4 lg:hidden"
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
        className="phone-menu absolute inset-x-0 top-full mt-px h-[calc(100dvh-var(--header-height)-var(--rail-height))] overflow-y-auto overscroll-contain bg-night lg:hidden"
      >
        {/* The extra foot keeps the last line above the action rail while the preview note is on screen. */}
        <div className="page flex min-h-full flex-col pb-24">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={close}
              className="group flex min-h-[5.25rem] items-center justify-between gap-4 border-b border-night-line py-3 text-white"
            >
              <span>
                <span className="block font-display text-[2rem] font-semibold leading-none group-aria-[current]:text-brass">
                  {link.label}
                </span>
                <span className="mt-1.5 block leading-snug text-night-body">{link.about}</span>
              </span>
              <ArrowRight
                size={iconSize.large}
                aria-hidden="true"
                className="shrink-0 text-brass group-aria-[current]:invisible"
              />
            </NavLink>
          ))}
          <address className="flex flex-col items-start pt-6 not-italic text-night-body">
            <a
              href={phoneHref}
              className="inline-flex min-h-control items-center font-display text-[2.5rem] font-semibold leading-none text-white"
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
