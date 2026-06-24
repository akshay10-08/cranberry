'use client';

// =============================================================================
// RevealOnScroll — intersection-based reveal animation wrapper
// Uses motion/react (motion package). Respects prefers-reduced-motion.
// =============================================================================

import { useState, useEffect, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { EASE_SMOOTH } from '@/lib/motion';

type Direction = 'up' | 'left' | 'right';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  /** Animation start delay in seconds */
  delay?: number;
  /** Direction the element slides in from */
  direction?: Direction;
}

/** Calculate the initial transform offset based on direction */
function getInitialOffset(direction: Direction) {
  switch (direction) {
    case 'left':
      return { x: -24, y: 0 };
    case 'right':
      return { x: 24, y: 0 };
    case 'up':
    default:
      return { x: 0, y: 24 };
  }
}

export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealOnScrollProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // If user prefers reduced motion, render children without animation wrapper
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const { x, y } = getInitialOffset(direction);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
