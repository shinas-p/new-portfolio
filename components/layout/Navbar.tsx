'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '@/data/portfolio';

export function Navbar() {
  const pathname = usePathname();
  const isContactPage = pathname === '/contact';

  const [activeId, setActiveId] = useState<string>(isContactPage ? 'contact' : 'home');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Track active section on homepage with IntersectionObserver
  useEffect(() => {
    if (isContactPage) {
      setActiveId('contact');
      return;
    }

    const sections = NAV_ITEMS.filter((item) => item.id !== 'contact')
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isContactPage]);

  // Scroll progress bar (transform scaleX for zero layout thrashing)
  useEffect(() => {
    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [pathname]);

  // Escape key & resize dismissal for mobile menu
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const getHref = (id: string) => {
    if (id === 'contact') return '/contact';
    if (id === 'home') return isContactPage ? '/' : '#home';
    return isContactPage ? `/#${id}` : `#${id}`;
  };

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMenuOpen(false);
    if (id === 'contact' || isContactPage) {
      return;
    }
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link
          className="brand"
          href={isContactPage ? '/' : '#home'}
          onClick={(e) => handleSectionClick(e, 'home')}
        >
          SHINAS P<span>.</span>
        </Link>

        <nav aria-label="Main navigation" className="desktop-nav">
          {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => {
            const isActive = !isContactPage && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={getHref(item.id)}
                onClick={(e) => handleSectionClick(e, item.id)}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className={`nav-cta ${isContactPage ? 'is-active' : ''}`}
            aria-current={isContactPage ? 'page' : undefined}
          >
            <span>Let’s Connect</span>
            <ArrowUpRight size={17} strokeWidth={2.75} aria-hidden="true" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? (
              <X size={20} strokeWidth={2.75} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="nav-progress-track" aria-hidden="true">
        <div ref={progressRef} className="nav-progress-fill" />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="mobile-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <nav
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <div className="mobile-drawer-links">
          {NAV_ITEMS.map((item, idx) => {
            const isActive =
              item.id === 'contact'
                ? isContactPage
                : !isContactPage && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={getHref(item.id)}
                onClick={(e) => handleSectionClick(e, item.id)}
                className={`mobile-drawer-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="mobile-link-num">0{idx + 1}</span>
                <span>{item.label}</span>
                <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
