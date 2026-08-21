"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { SiteNav } from "../_components/site-nav";
import { SiteFooter } from "../_components/site-footer";
import { Eyebrow, Flourish } from "../_components/chapter";

type Submission = {
  id: string;
  book_title: string;
  genre: string;
  description: string;
  status: string;
  created_at: string;
};

function statusStyle(status: string) {
  const value = status.toLowerCase();

  if (value === "approved") {
    return "border-green-500/30 bg-green-500/10 text-green-400";
  }

  if (value === "rejected") {
    return "border-red-500/30 bg-red-500/10 text-red-400";
  }

  return "border-gold/30 bg-gold/10 text-gold";
}

function statusIcon(status: string) {
  const value = status.toLowerCase();

  if (value === "approved") return "✓";
  if (value === "rejected") return "✕";
  return "◷";
}

export default function ProfilePage() {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [savingName, setSavingName] = useState(false);
  const [nameMessage, setNameMessage] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      window.location.replace("/login");
      return;
    }

    setEmail(user.email || "");

    const currentName =
      (user.user_metadata?.full_name as string | undefined) || "";
    setDisplayName(currentName);
    setNameInput(currentName);

    const { data, error } = await supabase
      .from("book_submissions")
      .select("id, book_title, genre, description, status, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Profile submissions error:", error);
    } else {
      setSubmissions(data || []);
    }

    setLoading(false);
  }

  async function handleSaveName() {
    const trimmed = nameInput.trim();

    if (!trimmed) {
      setNameMessage("Name can't be empty.");
      return;
    }

    setSavingName(true);
    setNameMessage("");

    const { error } = await supabase.auth.updateUser({
      data: { full_name: trimmed },
    });

    if (error) {
      console.error("Update name error:", error);
      setNameMessage("Couldn't update your name. Please try again.");
      setSavingName(false);
      return;
    }

    setDisplayName(trimmed);
    setEditingName(false);
    setSavingName(false);
    setNameMessage("Name updated! ✨");

    setTimeout(() => setNameMessage(""), 3000);
  }

  async function handleLogout() {
    setLoading(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
      setLoading(false);
      return;
    }

    // Force a fresh page/session
    window.location.replace("/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink text-parchment">
        <div className="text-center">
          <Eyebrow>Fortune Tales</Eyebrow>
          <div className="mt-6 space-y-3">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="mx-auto h-3 w-56 rounded-full bg-white/5"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ink text-parchment">
      <SiteNav
        links={[
          { href: "/", label: "Home" },
          { href: "/books", label: "Library" },
          { href: "/submit", label: "Submit a Book" },
        ]}
        action={{ label: "Log Out", onClick: handleLogout, tone: "danger" }}
      />

      {/* Profile Header */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-12">
        <motion.p
          className="text-xs tracking-[0.35em] text-gold"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          YOUR ACCOUNT
        </motion.p>

        <motion.h1
          className="mt-4 font-serif text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          Your Profile
        </motion.h1>

        <motion.p
          className="mt-5 text-parchment-dim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          {email}
        </motion.p>

        {/* Display name */}
        <motion.div
          className="mt-6 max-w-md"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {editingName ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your name"
                disabled={savingName}
                autoFocus
                className="flex-1 rounded-full border border-white/10 bg-ink-panel px-4 py-3 text-white outline-none transition focus:border-gold"
                whileFocus={{ scale: 1.01 }}
              />

              <div className="flex gap-2">
                <motion.button
                  type="button"
                  onClick={handleSaveName}
                  disabled={savingName}
                  className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-black transition hover:bg-gold-bright disabled:opacity-50"
                  whileHover={!savingName ? { y: -2, scale: 1.04 } : {}}
                  whileTap={{ scale: 0.97 }}
                >
                  {savingName ? "Saving..." : "Save"}
                </motion.button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingName(false);
                    setNameInput(displayName);
                    setNameMessage("");
                  }}
                  disabled={savingName}
                  className="rounded-full border border-white/10 px-5 py-3 text-sm text-parchment-dim transition hover:text-white disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-lg">
                {displayName || (
                  <span className="text-parchment-dim/50">
                    No name set yet
                  </span>
                )}
              </span>

              <button
                type="button"
                onClick={() => setEditingName(true)}
                className="text-sm text-gold underline decoration-gold/30 underline-offset-4 transition hover:text-gold-bright"
              >
                {displayName ? "Change name" : "Add a name"}
              </button>
            </div>
          )}

          {nameMessage && (
            <motion.p
              className="mt-3 text-sm text-gold"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {nameMessage}
            </motion.p>
          )}
        </motion.div>
      </section>

      {/* Submissions */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-gold">
              YOUR STORIES
            </p>
            <h2 className="mt-2 font-serif text-3xl">Book Submissions</h2>
          </div>

          <motion.a
            href="/submit"
            className="rounded-full border border-gold px-5 py-3 text-sm text-gold transition hover:bg-gold hover:text-black"
            whileHover={{ y: -2, scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Submit a Book
          </motion.a>
        </div>

        {submissions.length === 0 && (
          <motion.div
            className="rounded-2xl border border-gold/10 bg-ink-panel p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-5 text-4xl text-gold">✦</div>

            <h3 className="font-serif text-2xl">No Submissions Yet</h3>

            <p className="mt-3 text-parchment-dim">
              Your submitted books will appear here.
            </p>

            <Flourish />

            <a
              href="/submit"
              className="mt-7 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-black transition hover:bg-gold-bright"
            >
              Submit Your First Book
            </a>
          </motion.div>
        )}

        {submissions.length > 0 && (
          <div className="space-y-5">
            {submissions.map((submission, index) => (
              <motion.div
                key={submission.id}
                className="rounded-2xl border border-gold/10 bg-ink-panel p-6 transition hover:border-gold/30 md:p-8"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(212,175,55,0.1)" }}
              >
                <div className="flex flex-col gap-5 md:flex-row md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold">
                      {submission.genre}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                      {submission.book_title}
                    </h3>

                    <p className="mt-3 text-sm text-parchment-dim/60">
                      Submitted{" "}
                      {new Date(submission.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div
                    className={`flex h-fit items-center gap-2 self-start rounded-full border px-4 py-2 text-xs uppercase tracking-widest ${statusStyle(
                      submission.status
                    )}`}
                  >
                    <span aria-hidden="true">{statusIcon(submission.status)}</span>
                    {submission.status}
                  </div>
                </div>

                <p className="mt-6 leading-7 text-parchment-dim">
                  {submission.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <SiteFooter copyright={false} />
    </main>
  );
}
