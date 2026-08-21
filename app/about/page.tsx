"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SiteNav } from "../_components/site-nav";
import { SiteFooter } from "../_components/site-footer";
import { Eyebrow, Flourish, AmbientGlow, fadeUp } from "../_components/chapter";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Library" },
  { href: "/about", label: "About" },
  { href: "/submit", label: "Submit a Book" },
];

const PILLARS = [
  {
    mark: "✦",
    title: "A Home for New Stories",
    body: "Fortune Tales is a publishing platform built for writers who don't have an agent, an imprint, or a following yet — just a story worth telling. Every book in the library started the same way every other book on this site did: as a manuscript someone submitted and believed in.",
  },
  {
    mark: "✎",
    title: "A Simple Path to Publication",
    body: "Authors create an account, write a short description of their book, and upload a manuscript. Our team reads every submission, reviews it for fit and quality, and follows up directly — no gatekeeping fees, no confusing process, just a straightforward review.",
  },
  {
    mark: "◆",
    title: "A Library That Keeps Growing",
    body: "Fortune Tales launched with a single title, Adventure Trip with Laksh, and is adding new books as authors submit and finish the review process. Every accepted book gets its own page in the library, alongside its author's name and story.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Create an Account",
    body: "Sign up with an email and password to start your Fortune Tales profile.",
  },
  {
    step: "02",
    title: "Submit Your Manuscript",
    body: "Share your book's title, genre, and description, then upload a PDF or EPUB of your manuscript.",
  },
  {
    step: "03",
    title: "We Review Your Story",
    body: "Our team reads every submission and updates its status on your profile as it moves through review.",
  },
  {
    step: "04",
    title: "Join the Library",
    body: "Accepted books are added to the Fortune Tales library with their own page for readers to discover.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-parchment">
      <SiteNav links={NAV_LINKS} />

      {/* ==================== HERO ==================== */}
      <section className="relative px-6 pt-24 pb-16 text-center">
        <AmbientGlow />

        <Eyebrow>Our Story</Eyebrow>

        <motion.h1
          className="mt-4 font-serif text-5xl font-bold md:text-7xl"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          About Fortune Tales
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-parchment-dim md:text-xl"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Fortune Tales is a growing library for independent authors —
          a place to submit a story, get it reviewed, and see it discovered
          by readers.
        </motion.p>

        <Flourish />
      </section>

      {/* ==================== INTRO / MISSION ==================== */}
      <section className="px-8 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            className="text-lg leading-8 text-parchment-dim md:text-xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <span
              aria-hidden="true"
              className="float-left mr-3 mt-1 font-serif text-6xl leading-[0.8] text-gold"
            >
              F
            </span>
            ortune Tales exists because most good stories never find a
            reader. We built a place where a finished manuscript — adventure,
            fantasy, mystery, or anything in between — can become a real book
            on a real shelf, without needing an agent or an existing
            audience first. Every title we publish is chosen because our
            team read it and believed readers should get the chance to,
            too.
          </motion.p>
        </div>
      </section>

      {/* ==================== WHAT WE DO ==================== */}
      <section className="bg-ink-panel/60 px-8 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <Eyebrow>What We Do</Eyebrow>
            <motion.h2
              className="mt-4 font-serif text-4xl md:text-5xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              Three Things We Care About
            </motion.h2>
            <Flourish />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                className="rounded-2xl border border-gold/10 bg-ink-panel p-8 transition hover:border-gold/30"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -8, scale: 1.015, boxShadow: "0 25px 50px rgba(212,175,55,0.12)" }}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/5 text-xl text-gold">
                  {pillar.mark}
                </span>

                <h3 className="mt-6 font-serif text-2xl">{pillar.title}</h3>

                <p className="mt-4 leading-7 text-parchment-dim">
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="px-8 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <Eyebrow>From Manuscript to Library</Eyebrow>
            <motion.h2
              className="mt-4 font-serif text-4xl md:text-5xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              How Publishing Works Here
            </motion.h2>
            <Flourish />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                className="flex gap-5 rounded-2xl border border-gold/10 bg-ink-panel p-7 transition hover:border-gold/30"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <span className="font-serif text-3xl text-gold/50">
                  {item.step}
                </span>

                <div>
                  <h3 className="font-serif text-xl">{item.title}</h3>
                  <p className="mt-2 leading-6 text-parchment-dim">
                    {item.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FOUNDER ==================== */}
      <section className="px-8 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <Eyebrow>Leadership</Eyebrow>
            <motion.h2
              className="mt-4 font-serif text-4xl md:text-5xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              Our Founder &amp; CEO
            </motion.h2>
            <Flourish />
          </div>

          <motion.div
            className="grid gap-10 rounded-3xl border border-gold/10 bg-ink-panel p-8 md:grid-cols-[auto_1fr] md:gap-14 md:p-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <motion.div
                className="h-32 w-32 overflow-hidden rounded-full border border-gold/40 shadow-lg"
                whileHover={{ scale: 1.05, borderColor: "rgba(212,175,55,0.7)" }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/founder-photo.jpg"
                  alt="Lakshya Trivedi, Founder & CEO of Fortune Tales"
                  width={300}
                  height={300}
                  className="h-full w-full object-cover"
                  priority
                />
              </motion.div>

              <p className="mt-5 font-serif text-xl text-parchment">
                Lakshya Trivedi
              </p>
              <p className="text-sm uppercase tracking-[0.25em] text-gold">
                Founder &amp; CEO
              </p>
            </div>

            <div>
              <p className="leading-8 text-parchment-dim">
                Lakshya founded Fortune Tales as both its first author and
                its builder — he wrote the site&apos;s first two titles
                himself before opening submissions to other writers. That
                dual role shapes how he thinks about the platform: less like
                a portfolio, more like a proper e-book store that authors and
                readers can actually rely on.
              </p>

              <div className="relative mt-8 border-l-2 border-gold/40 pl-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] -top-2 font-serif text-5xl text-gold/40"
                >
                  “
                </span>
                <p className="font-serif text-xl italic leading-8 text-parchment md:text-2xl">
                  My goal for Fortune Tales is simple — grow it into a real
                  e-book store, not just a hobby site. That means every book
                  sold, every new author who joins, and every part of the
                  site itself has to keep getting better. I want people to
                  visit, actually enjoy browsing, and trust that what they
                  buy is worth reading.
                </p>
              </div>

              <p className="mt-8 leading-8 text-parchment-dim">
                That vision is why the library keeps growing one title at a
                time instead of launching with a huge catalog — every book
                is reviewed personally, and every part of the site, from the
                submission form to checkout, is something Lakshya is
                actively working to improve as Fortune Tales grows.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== GROWING LIBRARY ==================== */}
      <section className="bg-ink-panel/60 px-8 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Where We're Headed</Eyebrow>

          <motion.h2
            className="mt-4 font-serif text-4xl md:text-5xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            A Library That's Just Getting Started
          </motion.h2>

          <motion.p
            className="mt-6 text-lg leading-8 text-parchment-dim"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            Fortune Tales began with one book — Adventure Trip with Laksh —
            and every new submission adds another page to the library. We're
            reviewing new manuscripts as they arrive, and each accepted
            story means one more author sees their work published and one
            more genre, voice, or world for readers to discover. The library
            you see today is the smallest it will ever be.
          </motion.p>

          <motion.a
            href="/submit"
            className="mt-9 inline-block rounded-full bg-gold px-8 py-4 font-semibold text-black transition hover:bg-gold-bright"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            whileHover={{
              y: -4,
              scale: 1.03,
              boxShadow: "0 15px 35px rgba(212,175,55,0.2)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            Be Part of the Next Chapter
          </motion.a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
