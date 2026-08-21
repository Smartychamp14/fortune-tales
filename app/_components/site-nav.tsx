"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

export type NavLink = { href: string; label: string };

export type NavAction = {
  label: string;
  href?: string;
  onClick?: () => void;
  tone?: "default" | "danger";
};

/** Sticky, blurred site navigation shared by every page. Highlights the
 *  current route automatically and accepts an optional trailing action
 *  (Log Out, Back to Website, etc.) alongside the link set. */
export function SiteNav({
  links,
  action,
  compact = false,
}: {
  links: NavLink[];
  action?: NavAction;
  /** Text wordmark instead of the full logo image — used on narrow,
   *  single-purpose pages like auth. */
  compact?: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-gold/20 bg-ink/80 px-8 py-5 backdrop-blur-md">
      <motion.a
        href="/"
        className="flex shrink-0 items-center"
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        {compact ? (
          <span className="font-serif text-2xl font-bold text-gold">
            Fortune Tales
          </span>
        ) : (
          <Image
            src="/logo.png"
            alt="Fortune Tales"
            width={180}
            height={180}
            className="h-14 w-auto object-contain"
            priority
          />
        )}
      </motion.a>

      <motion.div
        className="flex items-center gap-8 text-sm sm:gap-10"
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {links.map((link) => {
          const active = pathname === link.href;

          return (
            <a
              key={link.href}
              href={link.href}
              className={`group relative hidden py-1 transition sm:inline ${
                active ? "text-gold" : "text-parchment-dim hover:text-gold"
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ${
                  active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          );
        })}

        {action &&
          (action.href ? (
            <a
              href={action.href}
              className={`text-sm transition ${
                action.tone === "danger"
                  ? "text-parchment-dim hover:text-red-400"
                  : "text-parchment-dim hover:text-gold"
              }`}
            >
              {action.label}
            </a>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className={`text-sm transition ${
                action.tone === "danger"
                  ? "text-parchment-dim hover:text-red-400"
                  : "text-parchment-dim hover:text-gold"
              }`}
            >
              {action.label}
            </button>
          ))}
      </motion.div>
    </nav>
  );
}
