"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "motion/react";
import { SiteNav } from "../_components/site-nav";
import { SiteFooter } from "../_components/site-footer";
import { Eyebrow, Flourish, AmbientGlow, fadeUp } from "../_components/chapter";

const NAV_LINKS = [
  { href: "/books", label: "Library" },
  { href: "/about", label: "About" },
  { href: "/profile", label: "Profile" },
];

const GENRES = [
  "Adventure",
  "Fantasy",
  "Science Fiction",
  "Mystery",
  "Thriller",
  "Romance",
  "Horror",
  "Drama",
  "Comedy",
  "Other",
];

export default function SubmitPage() {
  const [authorName, setAuthorName] = useState("");
  const [email, setEmail] = useState("");
  const [bookTitle, setBookTitle] = useState("");
  const [genre, setGenre] = useState("Adventure");
  const [description, setDescription] = useState("");
  const [desiredPrice, setDesiredPrice] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedTitle, setSubmittedTitle] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setSubmitted(false);

    try {
      const supabase = createClient();

      // Get logged-in user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setMessage("You must be logged in to submit a book.");
        setLoading(false);
        return;
      }

      // Check manuscript
      if (!file) {
        setMessage("Please select your manuscript.");
        setLoading(false);
        return;
      }

      // Allowed formats
      const allowedTypes = ["application/pdf", "application/epub+zip"];

      if (!allowedTypes.includes(file.type)) {
        setMessage("Please upload a PDF or EPUB file.");
        setLoading(false);
        return;
      }

      // Maximum 20 MB
      const maxSize = 20 * 1024 * 1024;

      if (file.size > maxSize) {
        setMessage("Your manuscript must be smaller than 20 MB.");
        setLoading(false);
        return;
      }

      // Safe filename
      const safeFileName = file.name
        .replace(/[^a-zA-Z0-9._-]/g, "_")
        .replace(/\s+/g, "_");

      const filePath = `${user.id}/${Date.now()}-${safeFileName}`;

      // Upload manuscript
      const { error: uploadError } = await supabase.storage
        .from("manuscripts")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        console.error(uploadError);
        setMessage(
          "There was a problem uploading your manuscript. Please try again."
        );
        setLoading(false);
        return;
      }

      // Save submission
      const { error: submissionError } = await supabase
        .from("book_submissions")
        .insert({
          user_id: user.id,
          author_name: authorName,
          email: email,
          book_title: bookTitle,
          genre: genre,
          description: description,
          desired_price: parseFloat(desiredPrice),
          manuscript_path: filePath,
          status: "Pending",
        });

      // If database insert fails, delete uploaded manuscript
      if (submissionError) {
        console.error(submissionError);

        await supabase.storage.from("manuscripts").remove([filePath]);

        setMessage(
          "Your manuscript uploaded, but the submission could not be saved. Please try again."
        );
        setLoading(false);
        return;
      }

      // Success
      setSubmittedTitle(bookTitle);
      setSubmitted(true);

      // Reset form
      setAuthorName("");
      setEmail("");
      setBookTitle("");
      setGenre("Adventure");
      setDescription("");
      setDesiredPrice("");
      setFile(null);

      const fileInput = document.getElementById(
        "manuscript"
      ) as HTMLInputElement | null;

      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-ink text-parchment">
      <SiteNav links={NAV_LINKS} />

      {/* ================= HEADER ================= */}
      <section className="relative px-6 pt-20 pb-12 text-center">
        <AmbientGlow />

        <Eyebrow>Fortune Tales</Eyebrow>

        <motion.h1
          className="mt-4 font-serif text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Submit Your Book
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg leading-7 text-parchment-dim"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Have a story waiting to be discovered? Send us your manuscript and
          our team will review your submission.
        </motion.p>

        <Flourish />
      </section>

      {/* ================= SUCCESS MESSAGE ================= */}
      <AnimatePresence>
        {submitted && (
          <motion.section
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="px-6 pb-12"
          >
            <div className="mx-auto max-w-2xl rounded-3xl border border-gold/40 bg-ink-panel p-10 text-center shadow-2xl">
              <motion.div
                className="mb-5 flex justify-center"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.15 }}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 font-serif text-3xl text-gold">
                  ✓
                </span>
              </motion.div>

              <h2 className="font-serif text-3xl md:text-4xl">
                Submission Received
              </h2>

              <p className="mt-4 leading-7 text-parchment-dim">
                <span className="text-parchment">{submittedTitle}</span> has
                been successfully submitted.
              </p>

              <p className="mt-3 text-parchment-dim/70">
                We&apos;ll review your book and get back to you once
                we&apos;ve reviewed it. 📚✨
              </p>

              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <motion.a
                  href="/profile"
                  className="rounded-full bg-gold px-6 py-3 font-semibold text-black"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  View My Submissions
                </motion.a>

                <motion.button
                  onClick={() => {
                    setSubmitted(false);
                    setSubmittedTitle("");
                  }}
                  className="rounded-full border border-gold px-6 py-3 text-gold transition hover:bg-gold hover:text-black"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Submit Another Book
                </motion.button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ================= FORM ================= */}
      {!submitted && (
        <section className="px-6 pb-24">
          <motion.form
            onSubmit={handleSubmit}
            className="mx-auto max-w-2xl rounded-3xl border border-gold/10 bg-ink-panel p-8 shadow-xl md:p-10"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
            initial="hidden"
            animate="show"
          >
            <motion.div className="mb-6" variants={fadeUp}>
              <label className="mb-2 block text-sm text-gold">
                Author Name
              </label>
              <motion.input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your name"
                required
                disabled={loading}
                className="w-full rounded-full border border-white/10 bg-ink px-5 py-4 text-white outline-none transition focus:border-gold"
                whileFocus={{ scale: 1.01 }}
              />
            </motion.div>

            <motion.div className="mb-6" variants={fadeUp}>
              <label className="mb-2 block text-sm text-gold">
                Email Address
              </label>
              <motion.input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                disabled={loading}
                className="w-full rounded-full border border-white/10 bg-ink px-5 py-4 text-white outline-none transition focus:border-gold"
                whileFocus={{ scale: 1.01 }}
              />
            </motion.div>

            <motion.div className="mb-6" variants={fadeUp}>
              <label className="mb-2 block text-sm text-gold">
                Book Title
              </label>
              <motion.input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="Enter your book title"
                required
                disabled={loading}
                className="w-full rounded-full border border-white/10 bg-ink px-5 py-4 text-white outline-none transition focus:border-gold"
                whileFocus={{ scale: 1.01 }}
              />
            </motion.div>

            <motion.div className="mb-6" variants={fadeUp}>
              <label className="mb-2 block text-sm text-gold">Genre</label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                disabled={loading}
                className="w-full rounded-full border border-white/10 bg-ink px-5 py-4 text-white outline-none transition focus:border-gold"
              >
                {GENRES.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </motion.div>

            <motion.div className="mb-6" variants={fadeUp}>
              <label className="mb-2 block text-sm text-gold">
                About Your Book
              </label>
              <motion.textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us about your story..."
                required
                disabled={loading}
                rows={6}
                className="w-full resize-none rounded-2xl border border-white/10 bg-ink px-5 py-4 text-white outline-none transition focus:border-gold"
                whileFocus={{ scale: 1.005 }}
              />
            </motion.div>

            <motion.div className="mb-6" variants={fadeUp}>
              <label className="mb-2 block text-sm text-gold">
                In What Price Do You Want to Sell Your Book? (₹ INR)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-parchment-dim">
                  ₹
                </span>
                <motion.input
                  type="number"
                  inputMode="numeric"
                  value={desiredPrice}
                  onChange={(e) => setDesiredPrice(e.target.value)}
                  placeholder="499"
                  min="0"
                  step="1"
                  required
                  disabled={loading}
                  className="w-full rounded-full border border-white/10 bg-ink py-4 pl-9 pr-5 text-white outline-none transition focus:border-gold"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>
              <p className="mt-2 text-xs text-parchment-dim/50">
                Your suggested retail price in Indian Rupees (₹). Our team
                may discuss this with you during review.
              </p>
            </motion.div>

            <motion.div className="mb-8" variants={fadeUp}>
              <label htmlFor="manuscript" className="mb-2 block text-sm text-gold">
                Manuscript
              </label>

              <div className="rounded-2xl border border-dashed border-white/20 bg-ink p-6 transition hover:border-gold/40">
                <input
                  id="manuscript"
                  type="file"
                  accept=".pdf,.epub,application/pdf,application/epub+zip"
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0] || null;
                    setFile(selectedFile);
                  }}
                  required
                  disabled={loading}
                  className="w-full text-sm text-parchment-dim file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-gold file:px-5 file:py-3 file:font-semibold file:text-black hover:file:bg-gold-bright"
                />

                <p className="mt-3 text-xs text-parchment-dim/50">
                  Accepted formats: PDF or EPUB · Maximum size: 20 MB
                </p>

                <AnimatePresence>
                  {file && (
                    <motion.p
                      className="mt-4 text-sm text-gold"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      Selected: {file.name}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            <AnimatePresence>
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-center text-sm text-red-400"
                >
                  {message}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-gold py-4 font-semibold text-black transition hover:bg-gold-bright disabled:opacity-50"
              variants={fadeUp}
              whileHover={loading ? {} : { scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? "Submitting..." : "Submit Your Book"}
            </motion.button>
          </motion.form>
        </section>
      )}

      <SiteFooter copyright={false} />
    </main>
  );
}
