import React from 'react';

export function Scallops({
  color = 'red',
  align = 'left',
  className = '',
}: {
  color?: 'red' | 'purple' | 'hotpink' | 'orange' | 'green';
  align?: 'left' | 'right';
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`scallops scallops-${color} ${align === 'right' ? 'scallops-right' : 'scallops-left'} ${className}`}
    >
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

export function Asterisk({
  className = '',
  parallaxSpeed,
}: {
  className?: string;
  parallaxSpeed?: number;
}) {
  return (
    <span
      aria-hidden="true"
      data-asterisk=""
      data-parallax={parallaxSpeed !== undefined ? String(parallaxSpeed) : undefined}
      className={`star ${className}`}
    >
      ✱
    </span>
  );
}

export function Ring({
  className = '',
  parallaxSpeed,
}: {
  className?: string;
  parallaxSpeed?: number;
}) {
  return (
    <div
      aria-hidden="true"
      data-parallax={parallaxSpeed !== undefined ? String(parallaxSpeed) : undefined}
      className={`ring ${className}`}
    />
  );
}

export function DotMatrix({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`dots ${className}`} />;
}
