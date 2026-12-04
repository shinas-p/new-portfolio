import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'text-center mx-auto' : ''} ${className}`.trim()}>
      {eyebrow && (
        <span className="eyebrow-tag" data-reveal-up="">
          {eyebrow}
        </span>
      )}
      <div className="mask-wrap">
        <h2 data-mask-reveal="">{title}</h2>
      </div>
      {subtitle && (
        <p className="subtitle" data-reveal-up="">
          {subtitle}
        </p>
      )}
    </div>
  );
}
