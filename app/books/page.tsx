"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SiteNav } from "../_components/site-nav";
import { SiteFooter } from "../_components/site-footer";
import { Eyebrow, Flourish, AmbientGlow, fadeUp } from "../_components/chapter";
import { AlienInvasionCover } from "../_components/alien-cover";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/submit", label: "Submit Your Book" },
  { href: "/about", label: "About" },
];

function ComingSoonCard({
  title,
  description,
  delay,
  spinDelay,
}: {
  title: string;
  description: string;
  delay: number;
  spinDelay: number;
}) {
  return (
    <motion.div
      className="rounded-2xl border border-gold/10 bg-ink-panel overflow-hidden"
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: "easeOut" }}
      whileHover={{
        y: -10,
        scale: 1.015,
        borderColor: "rgba(212,175,55,0.4)",
        boxShadow: "0 25px 50px rgba(0,0,0,0.35)",
      }}
    >
      <div className="flex aspect-[2/3] items-center justify-center bg-[#181818]">
        <motion.div
          className="text-center"
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: spinDelay,
          }}
        >
          <motion.div
            className="mb-5 text-5xl text-gold"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: spinDelay,
            }}
          >
            ✦
          </motion.div>

          <p className="text-sm tracking-[0.3em] text-gold">COMING SOON</p>
        </motion.div>
      </div>

      <div className="p-6">
        <p className="text-xs uppercase tracking-widest text-gold">
          Upcoming
        </p>
        <h2 className="mt-2 font-serif text-2xl">{title}</h2>
        <p className="mt-4 text-sm leading-6 text-parchment-dim">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function BooksPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-parchment">
      <SiteNav links={NAV_LINKS} />

      {/* ==================== HEADER ==================== */}
      <section className="relative px-6 pt-24 pb-16 text-center">
        <AmbientGlow />

        <Eyebrow>Fortune Tales</Eyebrow>

        <motion.h1
          className="mt-4 font-serif text-5xl font-bold md:text-7xl"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          The Library
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg text-parchment-dim"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Explore stories, adventures, and worlds waiting to be discovered.
        </motion.p>

        <Flourish />
      </section>

      {/* ==================== BOOKS ==================== */}
      <section className="px-8 pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Adventure Trip with Laksh */}
            <motion.div
              className="group rounded-2xl border border-gold/10 bg-ink-panel overflow-hidden"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
              whileHover={{
                y: -10,
                scale: 1.015,
                borderColor: "rgba(212,175,55,0.6)",
                boxShadow: "0 25px 50px rgba(0,0,0,0.45)",
              }}
            >
              <div className="flex aspect-[2/3] items-center justify-center overflow-hidden bg-[#181818]">
                <motion.div
                  className="h-full w-full"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Image
                    src="/adventure-trip-cover.png"
                    alt="Adventure Trip with Laksh book cover"
                    width={243}
                    height={356}
                    className="h-full w-full object-contain"
                  />
                </motion.div>
              </div>

              <div className="p-6">
                <motion.p
                  className="text-xs uppercase tracking-widest text-gold"
                  whileHover={{ x: 3 }}
                >
                  Adventure
                </motion.p>

                <h2 className="mt-2 font-serif text-2xl">
                  Adventure Trip with Laksh
                </h2>

                <p className="mt-3 text-sm text-parchment-dim">
                  Written by Lakshya Trivedi
                </p>

                <p className="mt-4 text-sm leading-6 text-parchment-dim/80">
                  Join Laksh on an unforgettable adventure filled with
                  discovery, excitement, and new experiences.
                </p>

                <motion.a
                  href="/books/adventure-trip"
                  className="mt-6 inline-block rounded-full border border-gold px-6 py-3 text-gold transition hover:bg-gold hover:text-black"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  View Book
                </motion.a>
              </div>
            </motion.div>

            <ComingSoonCard
              title="A New Story"
              description="Another unforgettable Fortune Tales story is currently being prepared."
              delay={0.25}
              spinDelay={0}
            />

            {/* Alien Invasion on Earth */}
            <motion.div
              className="group rounded-2xl border border-gold/10 bg-ink-panel overflow-hidden"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.4, ease: "easeOut" }}
              whileHover={{
                y: -10,
                scale: 1.015,
                borderColor: "rgba(212,175,55,0.6)",
                boxShadow: "0 25px 50px rgba(0,0,0,0.45)",
              }}
            >
              <div className="flex aspect-[2/3] items-center justify-center overflow-hidden bg-[#181818]">
                <motion.div
                  className="h-full w-full"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <AlienInvasionCover className="h-full w-full" />
                </motion.div>
              </div>

              <div className="p-6">
                <motion.p
                  className="text-xs uppercase tracking-widest text-gold"
                  whileHover={{ x: 3 }}
                >
                  Science Fiction
                </motion.p>

                <h2 className="mt-2 font-serif text-2xl">
                  Alien Invasion on Earth
                </h2>

                <p className="mt-3 text-sm text-parchment-dim">
                  Written by Lakshya Trivedi
                </p>

                <p className="mt-4 text-sm leading-6 text-parchment-dim/80">
                  A strange hum in the sky, a citywide alert, and the first
                  hours of contact no one saw coming.
                </p>

                <motion.a
                  href="/books/alien-invasion-on-earth"
                  className="mt-6 inline-block rounded-full border border-gold px-6 py-3 text-gold transition hover:bg-gold hover:text-black"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  View Book
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== SUBMIT CTA ==================== */}
      <section className="bg-ink-panel/60 px-8 py-24">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm tracking-[0.3em] text-gold">HAVE A STORY?</p>

          <motion.h2
            className="mt-4 font-serif text-4xl md:text-5xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            Become Part of Fortune Tales
          </motion.h2>

          <p className="mt-5 text-lg text-parchment-dim">
            Have a story of your own? Submit it and let us discover what
            you&apos;ve created.
          </p>

          <motion.a
            href="/submit"
            className="mt-8 inline-block rounded-full bg-gold px-8 py-4 font-semibold text-black transition hover:bg-gold-bright"
            whileHover={{
              y: -5,
              scale: 1.03,
              boxShadow: "0 15px 35px rgba(212,175,55,0.2)",
            }}
            whileTap={{ scale: 0.96 }}
          >
            Submit Your Book
          </motion.a>
        </motion.div>
      </section>

      <SiteFooter />
    </main>
  );
}
