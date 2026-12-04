import React from 'react';

export function SectionArt({ kind }: { kind: 'book' | 'trophy' | 'mail' }) {
  return (
    <div className={`art art-${kind}`} aria-hidden="true" data-float="">
      <svg viewBox="0 0 180 160" fill="none" stroke="#111111" strokeWidth="5" strokeLinejoin="round">
        {kind === 'book' ? (
          <>
            <path fill="#FFFFFF" d="M20 40 88 18 160 40V135L88 113 20 135Z" />
            <path d="M88 18V113M35 58l36-12M35 82l36-12M105 44l38 12M105 68l38 12" />
          </>
        ) : kind === 'trophy' ? (
          <>
            <path
              fill="#FFE500"
              d="M52 25h76v17h30v22q0 40-36 40-12 22-32 22t-32-22Q22 104 22 64V42h30Z"
            />
            <path d="M90 126v22m-24 0h48" strokeWidth="10" strokeLinecap="round" />
            <path
              fill="#FFFFFF"
              stroke="none"
              d="m90 42 8 20 22 1-17 14 6 21-19-12-19 12 6-21-17-14 22-1Z"
            />
          </>
        ) : (
          <>
            <rect x="12" y="24" width="156" height="112" rx="8" fill="#FFAD75" />
            <path d="m12 30 78 63 78-63M12 136l55-58m101 58-55-58" />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Bespoke Neo-Brutalist illustration for Ledgify (Student Union & Club Finance Platform)
 * used because the live URL is gated behind an authentication clearance check.
 */
export function LedgifyIllustration() {
  return (
    <div className="ledgify-art" aria-hidden="true">
      <div className="ledgify-topbar">
        <span className="ledgify-logo">LEDGIFY</span>
        <span className="ledgify-pill">UNION FINANCE</span>
      </div>
      <div className="ledgify-grid">
        <div className="ledgify-stat lime">
          <span className="ledgify-stat-label">BALANCE</span>
          <span className="ledgify-stat-val">₹48,250</span>
        </div>
        <div className="ledgify-stat white">
          <span className="ledgify-stat-label">ALLOCATED</span>
          <span className="ledgify-stat-val">12 CLUBS</span>
        </div>
      </div>
      <div className="ledgify-ledger">
        <div className="ledgify-row">
          <span className="ledgify-dot green" />
          <span className="ledgify-line long" />
          <span className="ledgify-amt">+₹12,000</span>
        </div>
        <div className="ledgify-row">
          <span className="ledgify-dot orange" />
          <span className="ledgify-line mid" />
          <span className="ledgify-amt">-₹3,450</span>
        </div>
        <div className="ledgify-row">
          <span className="ledgify-dot purple" />
          <span className="ledgify-line short" />
          <span className="ledgify-amt">VERIFIED</span>
        </div>
      </div>
    </div>
  );
}
