"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { AlienInvasionCover } from "./_components/alien-cover";

/* =====================================================================
   NOTE: This homepage uses its own local nav/footer, now recolored to
   the site's black & gold "ink/gold" palette (see globals.css) to
   match the rest of the site. The old warm "forest & cream" tokens
   are still defined in globals.css in case they're needed elsewhere,
   but this page no longer references them.
   ===================================================================== */

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Library" },
  { href: "/about", label: "About" },
  { href: "/submit", label: "Submit a Book" },
];

const GENRES = [
  { label: "Adventure", icon: "🧭" },
  { label: "Fantasy", icon: "🗝️" },
  { label: "Mystery", icon: "🔍" },
  { label: "Romance", icon: "🌹" },
  { label: "Sci-Fi", icon: "🚀" },
  { label: "Kids", icon: "🧸" },
];

const VALUES = [
  {
    icon: "🖋️",
    title: "Open Submissions",
    body: "No agent, no imprint, no following required — just a finished manuscript and a story worth telling.",
  },
  {
    icon: "⚡",
    title: "Instant E-Book Delivery",
    body: "No shipping, no waiting. Every title is a digital e-book you can start reading right away.",
  },
  {
    icon: "✦",
    title: "A Growing Library",
    body: "The library you see today is the smallest it will ever be — every accepted book adds another page.",
  },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [authChecked, setAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data: { user } }) => {
      setIsLoggedIn(!!user);
      setAuthChecked(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session?.user);
      setAuthChecked(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    // isLoggedIn flips back to false via the onAuthStateChange listener above.
  }

  async function handleNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { error } = await supabase.from("newsletter_subscribers").insert({
        email: email.trim().toLowerCase(),
      });

      if (error) {
        console.error("Newsletter error:", error);

        if (error.code === "23505") {
          setMessage("You're already subscribed! 📚✨");
        } else {
          setMessage(`Subscription failed: ${error.message}`);
        }

        setLoading(false);
        return;
      }

      setMessage("You're subscribed! We'll keep you updated on new books. 📚✨");
      setEmail("");
    } catch (error) {
      console.error("Unexpected newsletter error:", error);
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-ink text-parchment">
      {/* ==================== NAVIGATION ==================== */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-gold/20 bg-ink/80 px-8 py-4 backdrop-blur-md">
        <motion.a
          href="/"
          className="flex flex-col leading-tight"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="font-serif text-2xl font-bold text-parchment">
            Fortune Tales
          </span>
          <span className="text-[11px] tracking-wide text-gold/80">
            Stories Worth Discovering
          </span>
        </motion.a>

        <motion.div
          className="hidden items-center gap-9 text-sm md:flex"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-parchment/80 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          className="flex min-w-[88px] items-center justify-end gap-5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {authChecked && (
            <motion.div
              key={isLoggedIn ? "logged-in" : "logged-out"}
              className="flex items-center gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {isLoggedIn ? (
                <>
                  <a
                    href="/profile"
                    className="hidden text-sm text-parchment/80 transition hover:text-gold sm:inline"
                  >
                    Profile
                  </a>

                  <motion.button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-black"
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Log Out
                  </motion.button>
                </>
              ) : (
                <>
                  <a
                    href="/login"
                    className="hidden text-sm text-parchment/80 transition hover:text-gold sm:inline"
                  >
                    Login
                  </a>

                  <motion.a
                    href="/login"
                    className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-black"
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Sign Up
                  </motion.a>
                </>
              )}
            </motion.div>
          )}
        </motion.div>
      </nav>

      {/* ==================== HERO ==================== */}
      <section className="px-8 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
          <div>
            <motion.h1
              className="font-serif text-5xl font-bold leading-[1.1] text-parchment md:text-6xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Discover Stories
              <br />
              You&apos;ll Love
            </motion.h1>

            <motion.p
              className="mt-6 max-w-md text-lg leading-7 text-parchment/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Browse a growing shelf of e-books from independent authors,
              start reading instantly on any device, and see your own story
              find its readers.
            </motion.p>

            <motion.p
              className="mt-4 text-sm font-medium tracking-wide text-parchment/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              📲 Instant digital delivery · Read on phone, tablet, or e-reader
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <motion.a
                href="/books"
                className="rounded-full border border-gold/30 bg-ink-panel px-7 py-3.5 font-semibold text-parchment transition hover:border-gold/60"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Browse the E-Book Store
              </motion.a>

              <motion.a
                href="/submit"
                className="rounded-full bg-gold px-7 py-3.5 font-semibold text-black"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Submit Your Story
              </motion.a>
            </motion.div>
          </div>

          {/* Hero visual — an e-reader mockup built from the real cover
              image, signaling "digital book" rather than a physical copy. */}
          <motion.div
            className="relative flex items-center justify-center rounded-3xl bg-ink-panel p-10 shadow-xl md:p-14"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <svg
              viewBox="0 0 340 260"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Leafy sprig */}
              <g stroke="#D4AF37" strokeWidth="2" fill="none" opacity="0.35">
                <path d="M255,40 C260,70 250,100 258,130" />
                <path d="M258,55 C270,50 278,40 282,28" />
                <path d="M258,80 C272,76 282,66 288,54" />
              </g>

              {/* Candle, kept for warmth even in a digital-first hero */}
              <g transform="translate(275,180)">
                <rect x="-13" y="0" width="26" height="30" rx="3" fill="#F8F5EC" />
                <ellipse cx="0" cy="0" rx="13" ry="4" fill="#FDF8ED" />
                <path
                  d="M0,-7 C4,-14 -4,-18 0,-27 C5,-20 7,-13 0,-7 Z"
                  fill="#D4AF37"
                  opacity="0.9"
                />
              </g>
            </svg>

            <motion.div
              className="relative z-10 rotate-[-2deg]"
              whileHover={{ rotate: 0, scale: 1.03 }}
              transition={{ duration: 0.4 }}
            >
              {/* Tablet / e-reader frame */}
              <div className="relative rounded-[2rem] bg-ink-panel p-3 shadow-2xl">
                <div className="relative w-56 overflow-hidden rounded-2xl bg-ink-panel md:w-64">
                  <Image
                    src="/adventure-trip-cover.png"
                    alt="Adventure Trip with Laksh — e-book cover shown on a reading device"
                    width={243}
                    height={356}
                    className="h-72 w-full object-cover md:h-80"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/15" />
                </div>
                <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ink/30" />
              </div>

              <motion.span
                className="absolute -right-4 -top-4 rounded-full bg-gold px-4 py-1.5 text-xs font-bold tracking-wide text-black shadow-lg"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6, ease: "backOut" }}
              >
                E-BOOK
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==================== EXPLORE BY GENRE ==================== */}
      <section className="bg-ink-panel/60 px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="text-center font-serif text-3xl font-bold text-parchment md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Explore by Genre
          </motion.h2>

          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {GENRES.map((genre, index) => (
              <motion.a
                key={genre.label}
                href="/books"
                className="flex flex-col items-center gap-3 rounded-2xl bg-ink-panel px-4 py-8 text-center transition"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -6, backgroundColor: "#1c1c20" }}
              >
                <span className="text-3xl">{genre.icon}</span>
                <span className="font-semibold text-parchment">
                  {genre.label}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FROM THE LIBRARY ==================== */}
      <section className="px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="text-center font-serif text-3xl font-bold text-parchment md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            E-Books in the Library
          </motion.h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <motion.a
              href="/books/adventure-trip"
              className="group relative overflow-hidden rounded-2xl bg-ink-panel border border-gold/10 shadow-lg transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(212,175,55,0.15)" }}
            >
              <div className="relative flex justify-center bg-ink-panel p-6">
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold tracking-wide text-black">
                  E-BOOK
                </span>
                <Image
                  src="/adventure-trip-cover.png"
                  alt="Adventure Trip with Laksh book cover"
                  width={243}
                  height={356}
                  className="h-56 w-auto object-contain"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Adventure
                </p>
                <h3 className="mt-2 font-serif text-xl font-bold text-parchment">
                  Adventure Trip with Laksh
                </h3>
                <p className="mt-1 text-sm text-parchment/60">
                  Lakshya Trivedi
                </p>
                <p className="mt-4 text-sm font-semibold text-parchment underline decoration-gold/40 underline-offset-4 transition group-hover:text-gold">
                  Get the E-Book →
                </p>
              </div>
            </motion.a>

            {/* Alien Invasion on Earth */}
            <motion.a
              href="/books/alien-invasion-on-earth"
              className="group relative overflow-hidden rounded-2xl bg-ink-panel border border-gold/10 shadow-lg transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(212,175,55,0.15)" }}
            >
              <div className="relative flex justify-center bg-ink-panel p-6">
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold tracking-wide text-black">
                  E-BOOK
                </span>
                <AlienInvasionCover className="h-56 w-auto" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Science Fiction
                </p>
                <h3 className="mt-2 font-serif text-xl font-bold text-parchment">
                  Alien Invasion on Earth
                </h3>
                <p className="mt-1 text-sm text-parchment/60">
                  Lakshya Trivedi
                </p>
                <p className="mt-4 text-sm font-semibold text-parchment underline decoration-gold/40 underline-offset-4 transition group-hover:text-gold">
                  Get the E-Book →
                </p>
              </div>
            </motion.a>

            {["A New Story"].map((title, index) => (
              <motion.div
                key={title}
                className="relative overflow-hidden rounded-2xl bg-ink-panel border border-gold/10 shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (index + 2) * 0.1 }}
              >
                <div className="relative flex h-56 items-center justify-center bg-ink-panel">
                  <span className="absolute left-4 top-4 rounded-full border border-gold/20 bg-black/30 px-3 py-1 text-[11px] font-bold tracking-wide text-parchment/60">
                    E-BOOK
                  </span>
                  <motion.span
                    className="text-4xl text-gold"
                    animate={{ rotate: [0, 6, -6, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.4,
                    }}
                  >
                    ✦
                  </motion.span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                    Coming Soon
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold text-parchment">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm text-parchment/60">
                    Currently in review.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY FORTUNE TALES ==================== */}
      <section className="bg-ink-panel/60 px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="text-center font-serif text-3xl font-bold text-parchment md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Why Fortune Tales?
          </motion.h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map((value, index) => (
              <motion.div
                key={value.title}
                className="rounded-2xl bg-ink-panel p-8 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <span className="text-3xl">{value.icon}</span>
                <h3 className="mt-4 font-serif text-xl font-bold text-parchment">
                  {value.title}
                </h3>
                <p className="mt-3 leading-6 text-parchment/65">{value.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== NEWSLETTER ==================== */}
      <section className="px-8 py-20">
        <motion.div
          className="mx-auto max-w-3xl rounded-3xl bg-ink-panel px-8 py-14 text-center shadow-2xl md:px-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-serif text-3xl font-bold text-parchment md:text-4xl">
            Stay in the Loop
          </h2>
          <p className="mx-auto mt-3 max-w-md text-parchment/70">
            Subscribe for new e-book releases, author updates, and stories
            worth discovering.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <motion.input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={loading}
              className="flex-1 rounded-full bg-ink px-5 py-3.5 text-parchment outline-none transition placeholder:text-parchment/40 focus:ring-2 focus:ring-gold"
              whileFocus={{ scale: 1.01 }}
            />

            <motion.button
              type="submit"
              disabled={loading}
              className="rounded-full bg-gold px-7 py-3.5 font-semibold text-black transition disabled:opacity-50"
              whileHover={!loading ? { scale: 1.04 } : {}}
              whileTap={!loading ? { scale: 0.96 } : {}}
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </motion.button>
          </form>

          {message && (
            <motion.p
              className="mt-5 text-sm text-gold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {message}
            </motion.p>
          )}
        </motion.div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-ink-panel px-8 pt-16 pb-8">
        <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-3">
          <div>
            <p className="font-serif text-xl font-bold text-parchment">
              Fortune Tales
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-parchment/60">
              A growing e-book store for independent authors. Read
              instantly, or submit a tale of your own.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              Quick Links
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-parchment/70">
              <a href="/" className="transition hover:text-gold">
                Home
              </a>
              <a href="/books" className="transition hover:text-gold">
                Library
              </a>
              <a href="/about" className="transition hover:text-gold">
                About
              </a>
              <a href="/submit" className="transition hover:text-gold">
                Submit a Book
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              Account
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-parchment/70">
              <a href="/login" className="transition hover:text-gold">
                Login / Sign Up
              </a>
              <a href="/profile" className="transition hover:text-gold">
                Your Profile
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-6xl border-t border-gold/10 pt-6 text-center text-xs text-parchment/40">
          © 2026 Fortune Tales. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
