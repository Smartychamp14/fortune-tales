"use client";

import { motion } from "motion/react";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Library" },
  { href: "/about", label: "About" },
  { href: "/submit", label: "Submit a Book" },
];

const FOOTER_ACCOUNT_LINKS = [
  { href: "/login", label: "Login / Sign Up" },
  { href: "/profile", label: "Your Profile" },
];

/** Shared closing footer, styled after the homepage's storefront footer
 *  (brand blurb + Quick Links + Account columns) so every page closes
 *  the same way. `compact` collapses back to a single centered column
 *  with just the wax seal + tagline — for narrow, single-purpose pages
 *  like auth and admin where a full link grid doesn't make sense.
 *  `tagline` swaps the line under the brand/seal for context-specific
 *  pages; `copyright` can be turned off for the same reason. */
export function SiteFooter({
  tagline = "A growing e-book library for independent authors. Read instantly, or submit a tale of your own.",
  copyright = true,
  compact = false,
}: {
  tagline?: string;
  copyright?: boolean;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <footer className="border-t border-gold/10 bg-ink-panel/60 py-14 text-center">
        <motion.div
          className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 font-serif text-sm text-gold"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "backOut" }}
        >
          FT
        </motion.div>

        <motion.p
          className="font-serif text-lg tracking-[0.15em] text-gold"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          FORTUNE TALES
        </motion.p>

        <motion.p
          className="mt-2 text-sm text-parchment-dim/70"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {tagline}
        </motion.p>

        {copyright && (
          <motion.p
            className="mt-4 text-xs text-parchment-dim/40"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            © 2026 Fortune Tales. All rights reserved.
          </motion.p>
        )}
      </footer>
    );
  }

  return (
    <footer className="border-t border-gold/10 bg-ink-panel/60 px-8 pt-16 pb-8">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 font-serif text-sm text-gold">
            FT
          </div>
          <p className="font-serif text-xl font-bold text-parchment">
            Fortune Tales
          </p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-parchment-dim/70">
            {tagline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Quick Links
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-parchment-dim">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Account
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-parchment-dim">
            {FOOTER_ACCOUNT_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {copyright && (
        <motion.div
          className="mx-auto mt-14 max-w-6xl border-t border-gold/10 pt-6 text-center text-xs text-parchment-dim/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          © 2026 Fortune Tales. All rights reserved.
        </motion.div>
      )}
    </footer>
  );
}
