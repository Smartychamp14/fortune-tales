"use client";

import { motion } from "motion/react";
import { SiteNav } from "../../_components/site-nav";
import { SiteFooter } from "../../_components/site-footer";
import { Eyebrow, Flourish } from "../../_components/chapter";
import { AlienInvasionCover } from "../../_components/alien-cover";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/about", label: "About" },
];

export default function AlienInvasionOnEarthPage() {
  return (
    <main className="min-h-screen bg-ink text-parchment">
      <SiteNav links={NAV_LINKS} />

      {/* Book Hero */}
      <section className="mx-auto max-w-6xl px-8 py-20">
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* Book Cover */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              className="w-full max-w-md overflow-hidden rounded-3xl border border-gold/20 bg-ink-panel p-4 shadow-2xl"
              whileHover={{ scale: 1.02, rotate: -0.5 }}
              transition={{ duration: 0.3 }}
            >
              <AlienInvasionCover className="h-auto w-full rounded-2xl" />
            </motion.div>
          </motion.div>

          {/* Book Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-gold">
              Science Fiction
            </p>

            <h1 className="mt-4 font-serif text-5xl font-bold leading-tight md:text-6xl">
              Alien Invasion
              <span className="block text-gold">on Earth</span>
            </h1>

            <p className="mt-6 text-lg text-parchment-dim">
              Written by{" "}
              <span className="text-parchment">Lakshya Trivedi</span>
            </p>

            <div className="my-8 h-px w-20 bg-gold" />

            <p className="text-lg leading-8 text-parchment-dim">
              An ordinary morning turns strange when a low, vibrating hum
              fills the air and emergency alerts start lighting up every
              screen in the city. What follows is a fast-moving first-contact
              story about the hours after everything changes.
            </p>

            {/* Book Details */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gold/10 bg-ink-panel p-5">
                <p className="text-xs uppercase tracking-widest text-gold">
                  Pages
                </p>
                <p className="mt-2 text-xl">33</p>
              </div>

              <div className="rounded-2xl border border-gold/10 bg-ink-panel p-5">
                <p className="text-xs uppercase tracking-widest text-gold">
                  Genre
                </p>
                <p className="mt-2 text-xl">Sci-Fi</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href="https://www.bribooks.com/bookstore/alien-invasion-on-earth-by-lakshya-trivedi/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-7 py-4 text-center font-semibold text-black"
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                View on BriBooks
              </motion.a>

              <motion.a
                href="https://www.bribooks.com/bookpreview/alien-invasion-on-earth-by-lakshya-trivedi/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-gold px-7 py-4 text-center text-gold"
                whileHover={{
                  y: -4,
                  scale: 1.04,
                  backgroundColor: "#D4AF37",
                  color: "#000000",
                }}
                whileTap={{ scale: 0.97 }}
              >
                Free Preview
              </motion.a>
            </div>

            <a
              href="/books"
              className="mt-6 inline-block text-sm text-parchment-dim underline decoration-gold/30 underline-offset-4 transition hover:text-gold"
            >
              ← Back to the Library
            </a>
          </motion.div>
        </div>
      </section>

      {/* About the Book */}
      <section className="bg-ink-panel/60">
        <div className="mx-auto max-w-4xl px-8 py-24 text-center">
          <Eyebrow>About the Book</Eyebrow>

          <motion.h2
            className="mt-4 font-serif text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            First Contact, One Ordinary Morning
          </motion.h2>

          <Flourish />

          <motion.p
            className="mt-8 text-lg leading-8 text-parchment-dim"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Alien Invasion on Earth is a science-fiction story by Lakshya
            Trivedi — the same author behind Adventure Trip with Laksh — this
            time trading exploration for a citywide emergency as strange
            signals in the sky turn into something much closer to home.
          </motion.p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
