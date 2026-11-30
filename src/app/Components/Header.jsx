'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { PROFILE } from '../../data/portfolio';
import BrandEmblem from './BrandEmblem';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/Projects/', label: 'Projects' },
  { href: '/#publications', label: 'Research' },
  { href: '/FAQs/', label: 'FAQs' },
  { href: '/Contact/', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);

  const isActive = (href) => {
    if (href.startsWith('/#')) return false;
    if (href === '/') return pathname === '/' || pathname === '/Home';
    return pathname.toLowerCase().startsWith(href.toLowerCase().replace(/\/$/, ''));
  };

  return (
    <header className="site-nav">
      <div className="scroll-progress" data-scroll-progress="" aria-hidden="true" />
      <div className="container nav-inner">
        <a className="brand-mark" href="/">
          <BrandEmblem size={42} className="brand-mark__img" />
          <span className="brand-mark__text">
            <strong>{PROFILE.brandWord}</strong>
            <small>{PROFILE.handle}</small>
          </span>
        </a>

        <nav className="nav-menu" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${isActive(item.href) ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta-wrap">
          <a className="btn-ember btn-sm" href="/#enquire">
            Let&apos;s Talk
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
              {open ? (
                <path d="M5 5l14 14M19 5L5 19" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-drawer" role="region" aria-label="Mobile menu">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-drawer__link ${isActive(item.href) ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#enquire"
            className="btn-ember"
            onClick={() => setOpen(false)}
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  );
}
