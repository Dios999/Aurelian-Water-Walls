'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type RevealTag = 'div' | 'section';

export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const sharedProps = {
    ref: ref as React.RefObject<any>,
    className: cn('reveal', visible && 'reveal-visible', className),
    style: { transitionDelay: `${delay}ms` },
  };

  if (as === 'section') {
    return <section {...sharedProps}>{children}</section>;
  }

  return <div {...sharedProps}>{children}</div>;
}
