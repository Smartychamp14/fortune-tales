"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SiteNav } from "../../_components/site-nav";
import { SiteFooter } from "../../_components/site-footer";
import { Eyebrow, Flourish } from "../../_components/chapter";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#books", label: "Books" },
  { href: "/about", label: "About" },
];

export default function AdventureTripPage() {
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
              className="w-full max-w-md rounded-3xl border border-gold/20 bg-ink-panel p-4 shadow-2xl"
              whileHover={{ scale: 1.02, rotate: -0.5 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/adventure-trip-cover.png"
                alt="Adventure Trip with Laksh book cover"
                width={243}
                height={356}
                className="h-auto w-full rounded-2xl object-contain"
                priority
              />
            </motion.div>
          </motion.div>

          {/* Book Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-gold">
              Adventure
            </p>

            <h1 className="mt-4 font-serif text-5xl font-bold leading-tight md:text-6xl">
              Adventure Trip
              <span className="block text-gold">with Laksh</span>
            </h1>

            <p className="mt-6 text-lg text-parchment-dim">
              Written by{" "}
              <span className="text-parchment">Lakshya Trivedi</span>
            </p>

            <div className="my-8 h-px w-20 bg-gold" />

            <p className="text-lg leading-8 text-parchment-dim">
              Join Laksh on an unforgettable adventure filled with
              exploration, discovery, and exciting experiences. A story
              created to take readers along for the journey.
            </p>

            {/* Book Details */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gold/10 bg-ink-panel p-5">
                <p className="text-xs uppercase tracking-widest text-gold">
                  Pages
                </p>
                <p className="mt-2 text-xl">205</p>
              </div>

              <div className="rounded-2xl border border-gold/10 bg-ink-panel p-5">
                <p className="text-xs uppercase tracking-widest text-gold">
                  Genre
                </p>
                <p className="mt-2 text-xl">Adventure</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href="https://www.bribooks.com/bookstore/adventure-trip-with-laksh/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-7 py-4 text-center font-semibold text-black"
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                View on BriBooks
              </motion.a>

              <motion.a
                href="/#books"
                className="rounded-full border border-gold px-7 py-4 text-center text-gold"
                whileHover={{
                  y: -4,
                  scale: 1.04,
                  backgroundColor: "#D4AF37",
                  color: "#000000",
                }}
                whileTap={{ scale: 0.97 }}
              >
                Back to Books
              </motion.a>
            </div>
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
            An Adventure Worth Discovering
          </motion.h2>

          <Flourish />

          <motion.p
            className="mt-8 text-lg leading-8 text-parchment-dim"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Adventure Trip with Laksh is a story created by Lakshya Trivedi,
            bringing readers along on a journey filled with adventure and
            discovery.
          </motion.p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
