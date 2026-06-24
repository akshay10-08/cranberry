// =============================================================================
// Motion Presets — animation variants and helpers (Part 6)
// Uses `motion` package (formerly Framer Motion). Import from `motion/react`.
// =============================================================================

import type { Variants, Transition } from "motion/react";

// ── Easing ───────────────────────────────────────────────────────────────────
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

// ── Transitions ──────────────────────────────────────────────────────────────
export const springTransition: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 30,
};

export const smoothTransition: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
};

// ── Reveal Variants ──────────────────────────────────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

// ── Stagger Container ────────────────────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

// ── Overlay / Modal ──────────────────────────────────────────────────────────
export const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.25 },
  },
};

// ── Slide variants ───────────────────────────────────────────────────────────
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const slideIn: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// ── Gold underline wipe ──────────────────────────────────────────────────────
// Used as CSS; included here for reference. Actual CSS in globals.css.

// ── Ken Burns ────────────────────────────────────────────────────────────────
// Hero background scale 1 → 1.08 over 14s — CSS keyframes in globals.css.

// ── Reduced Motion ───────────────────────────────────────────────────────────
export const reducedMotionFadeUp: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

/**
 * Returns the appropriate variants based on prefers-reduced-motion.
 * Use in components: const variants = useMotionVariants(fadeUp);
 */
export function getReducedMotionVariants(
  fullVariants: Variants,
  reducedVariants: Variants = reducedMotionFadeUp
): { full: Variants; reduced: Variants } {
  return { full: fullVariants, reduced: reducedVariants };
}
