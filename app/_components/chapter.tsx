"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

/** Roman numerals used by the homepage's own chapter sequence.
 *  Only reuse this on pages that are literally continuing that
 *  numbered story — other pages get <Eyebrow /> instead. */
export const ROMAN = ["I", "II", "III", "IV", "V", "VI"] as const;

/** Shared scroll-reveal used across every page for headings and cards. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

/** A wax-seal style chapter marker paired with a hairline rule.
 *  Reserved for the homepage, where section order is a real sequence. */
export function ChapterMark({
  index,
  label,
}: {
  index: 0 | 1 | 2 | 3 | 4 | 5;
  label: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="flex items-center justify-center gap-4"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6 }}
    >
      <span className="h-px w-10 bg-gold/25 sm:w-16" />

      <motion.span
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 font-serif text-sm text-gold"
        initial={reduceMotion ? false : { scale: 0.5, rotate: -25, opacity: 0 }}
        whileInView={reduceMotion ? undefined : { scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: "backOut" }}
      >
        {ROMAN[index]}
        <span className="absolute inset-0 rounded-full border border-gold/20 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      </motion.span>

      <span className="text-xs uppercase tracking-[0.35em] text-gold">
        {label}
      </span>

      <span className="h-px w-10 bg-gold/25 sm:w-16" />
    </motion.div>
  );
}

/** A plain tracked-gold label used on pages that aren't part of the
 *  homepage's chapter sequence (auth, submit, admin, book detail). */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      className="text-center text-xs tracking-[0.4em] text-gold"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.p>
  );
}

/** A small line-diamond-line ornament — the page's recurring signature
 *  mark, used to close out headings across every page. */
export function Flourish() {
  return (
    <svg
      viewBox="0 0 120 12"
      className="mx-auto mt-5 h-3 w-28 text-gold/70"
      aria-hidden="true"
    >
      <line x1="0" y1="6" x2="48" y2="6" stroke="currentColor" strokeWidth="1" />
      <path d="M60 0 L66 6 L60 12 L54 6 Z" fill="currentColor" opacity="0.85" />
      <line x1="72" y1="6" x2="120" y2="6" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Two soft, slowly-drifting glow blobs used behind hero/header content.
 *  Purely decorative — disabled entirely under reduced motion via CSS. */
export function AmbientGlow() {
  return (
    <>
      <div
        className="animate-ambient-drift pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-ambient-drift pointer-events-none absolute right-1/4 bottom-0 -z-10 h-72 w-72 rounded-full bg-wine/20 blur-3xl"
        style={{ animationDelay: "-7s" }}
        aria-hidden="true"
      />
    </>
  );
}
