import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'lime' | 'peach' | 'pink' | 'lavender' | 'white' | 'ink';

interface BrutalistButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  orangeShadow?: boolean;
  href: string;
  children: React.ReactNode;
}

export function BrutalistButton({
  variant = 'lime',
  orangeShadow = false,
  className = '',
  href,
  children,
  ...props
}: BrutalistButtonProps) {
  const classes = `brutal-btn btn-${variant} ${orangeShadow ? 'orange-shadow' : ''} ${className}`.trim();
  const isInternal = href.startsWith('/') && !props.download && props.target !== '_blank';

  if (isInternal) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
