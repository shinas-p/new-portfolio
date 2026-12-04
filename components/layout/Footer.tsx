'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { FOOTER_DATA } from '@/data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <Link href="/" className="brand footer-brand">
            {FOOTER_DATA.brand.replace('.', '')}
            <span>.</span>
          </Link>
          <p className="footer-copy">{FOOTER_DATA.copyright}</p>
        </div>

        <div className="footer-links">
          <a
            href={FOOTER_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-pill"
          >
            <span>GitHub</span>
            <ArrowUpRight size={15} strokeWidth={2.75} aria-hidden="true" />
          </a>
          <a
            href={FOOTER_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-pill"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={15} strokeWidth={2.75} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="footer-top-btn"
            aria-label="Back to top of page"
          >
            <ArrowUp size={16} strokeWidth={2.75} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
