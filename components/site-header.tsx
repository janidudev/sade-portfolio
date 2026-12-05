'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { nav } from '../lib/site';
import logo from '../public/images/logo.webp';

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const isOpen = openPath === pathname;

  function closeMenu(restoreFocus: boolean) {
    setOpenPath(null);
    if (restoreFocus) toggle.current?.focus();
  }

  return (
    <header className="masthead" onKeyDown={(event) => {
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        closeMenu(true);
      }
    }}>
      <div className="masthead-inner shell">
        <Link href="/#home" className="wordmark" onClick={() => closeMenu(false)}>
          <Image src={logo} alt="Words by Sade" loading="eager" unoptimized />
        </Link>
        <button ref={toggle} type="button" className="menu-toggle"
          aria-expanded={isOpen} aria-controls="main-nav" aria-label={isOpen ? 'Close menu' : 'Menu'}
          onClick={() => isOpen ? closeMenu(false) : setOpenPath(pathname)}>
          <span className="menu-lines" aria-hidden="true" />
        </button>
        <nav id="main-nav" aria-label="Main navigation" className={isOpen ? 'main-nav is-open' : 'main-nav'}>
          {nav.map(({ label, href }) => (
            <Link key={href} href={href} onClick={() => closeMenu(false)}>{label}</Link>
          ))}
          <Link href="/#collaborate" className="mobile-collaborate" onClick={() => closeMenu(false)}>Let’s collaborate <span aria-hidden="true">↗</span></Link>
        </nav>
        <Link href="/#collaborate" className="header-collaborate" onClick={() => closeMenu(false)}>Let’s collaborate <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
