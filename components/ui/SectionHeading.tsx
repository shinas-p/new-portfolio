import React from 'react';

interface SectionHeadingProps {
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'text-center mx-auto' : ''} ${className}`.trim()}>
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
