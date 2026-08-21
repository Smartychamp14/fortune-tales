"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { SiteFooter } from "../_components/site-footer";
import { Eyebrow, AmbientGlow } from "../_components/chapter";

type Submission = {
  id: number;
  author_name: string;
  email: string;
  book_title: string;
  genre: string;
  description: string;
  created_at: string;
  status: string;
  manuscript_path: string | null;
};

/** Eases a stat card's number up from 0 to its target on mount, using
 *  requestAnimationFrame directly (no dependency on motion's imperative
 *  animate API, which keeps this safe across library versions). */
function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let raf = 0;

    function step(timestamp: number) {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    }

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function StatCard({ label, value }: { label: string; value: number }) {
  const displayValue = useCountUp(value);

  return (
    <motion.div
      className="rounded-2xl border border-gold/10 bg-ink-panel p-7 transition hover:border-gold/30"
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      }}
      whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(212,175,55,0.1)" }}
    >
      <p className="text-sm text-parchment-dim">{label}</p>
      <p className="mt-3 font-serif text-5xl text-gold">{displayValue}</p>
    </motion.div>
  );
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [subscriberCount, setSubscriberCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const supabase = createClient();

  useEffect(() => {
    async function checkAdmin() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      // Not logged in
      if (!user) {
        window.location.href = "/login";
        return;
      }

      // Check admin status
      const { data: adminUser, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError) {
        console.error(adminError);
        setErrorMessage("Unable to verify administrator access.");
        setLoading(false);
        return;
      }

      // Not an admin
      if (!adminUser) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      setAuthorized(true);

      // Get submissions
      const { data: submissionData, error: submissionError } = await supabase
        .from("book_submissions")
        .select("*")
        .order("created_at", { ascending: false });

      if (submissionError) {
        console.error(submissionError);
        setErrorMessage("Unable to load book submissions.");
        setLoading(false);
        return;
      }

      // Get subscriber count
      const { count, error: subscriberError } = await supabase
        .from("newsletter_subscribers")
        .select("*", { count: "exact", head: true });

      if (subscriberError) {
        console.error(subscriberError);
        setErrorMessage("Unable to load subscriber information.");
        setLoading(false);
        return;
      }

      setSubmissions(submissionData || []);
      setSubscriberCount(count || 0);

      setLoading(false);
    }

    checkAdmin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function downloadManuscript(
    submissionId: number,
    manuscriptPath: string
  ) {
    try {
      setDownloadingId(submissionId);
      setErrorMessage("");

      // Create a temporary signed URL. This keeps the Storage bucket
      // private.
      const { data, error } = await supabase.storage
        .from("manuscripts")
        .createSignedUrl(manuscriptPath, 60);

      if (error || !data?.signedUrl) {
        console.error(error);
        setErrorMessage("Unable to create a secure download link.");
        setDownloadingId(null);
        return;
      }

      // Open the temporary URL
      window.open(data.signedUrl, "_blank");

      setDownloadingId(null);
    } catch (error) {
      console.error(error);
      setErrorMessage("Something went wrong while downloading the manuscript.");
      setDownloadingId(null);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  // Loading screen
  if (loading) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink text-parchment">
        <AmbientGlow />
        <div className="text-center">
          <Eyebrow>Fortune Tales</Eyebrow>
          <motion.h1
            className="mt-4 font-serif text-3xl"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            Checking Access...
          </motion.h1>
        </div>
      </main>
    );
  }

  // Access denied
  if (!authorized) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6 text-parchment">
        <AmbientGlow />

        <motion.div
          className="max-w-md text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-3xl text-gold">
            🔒
          </div>

          <Eyebrow>Fortune Tales</Eyebrow>

          <h1 className="mt-4 font-serif text-4xl">Access Denied</h1>

          <p className="mt-5 leading-7 text-parchment-dim">
            You don&apos;t have permission to access the Fortune Tales
            administration dashboard.
          </p>

          {errorMessage && (
            <p className="mt-5 text-sm text-red-400">{errorMessage}</p>
          )}

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/"
              className="rounded-full border border-white/10 px-7 py-3 text-parchment-dim transition hover:text-white"
            >
              Back to Website
            </a>

            <a
              href="/login"
              className="rounded-full bg-gold px-7 py-3 font-semibold text-black transition hover:bg-gold-bright"
            >
              Log In
            </a>
          </div>
        </motion.div>
      </main>
    );
  }

  // Admin dashboard
  return (
    <main className="min-h-screen bg-ink text-parchment">
      <header className="border-b border-gold/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-8 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs tracking-[0.35em] text-gold">
              FORTUNE TALES
            </p>
            <h1 className="mt-2 font-serif text-3xl md:text-4xl">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="/"
              className="text-sm text-parchment-dim transition hover:text-gold"
            >
              Website
            </a>

            <button
              onClick={logout}
              className="text-sm text-parchment-dim transition hover:text-red-400"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-8 py-12">
        {errorMessage && (
          <div className="mb-8 rounded-2xl border border-red-500/30 bg-red-500/5 p-5 text-red-400">
            {errorMessage}
          </div>
        )}

        {/* Statistics */}
        <motion.div
          className="mb-14 grid gap-6 md:grid-cols-2"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          animate="show"
        >
          <StatCard label="Newsletter Subscribers" value={subscriberCount} />
          <StatCard label="Book Submissions" value={submissions.length} />
        </motion.div>

        {/* Submissions */}
        <div>
          <div className="mb-8">
            <p className="text-xs tracking-[0.3em] text-gold">AUTHORS</p>
            <h2 className="mt-2 font-serif text-4xl">Book Submissions</h2>
          </div>

          {submissions.length === 0 ? (
            <div className="rounded-2xl border border-gold/10 bg-ink-panel p-12 text-center">
              <p className="text-parchment-dim">No book submissions yet.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {submissions.map((submission, index) => (
                <motion.article
                  key={submission.id}
                  className="rounded-2xl border border-gold/10 bg-ink-panel p-7 transition hover:border-gold/30"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index, 8) * 0.05 }}
                  whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(212,175,55,0.1)" }}
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-gold">
                        {submission.genre}
                      </p>

                      <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                        {submission.book_title}
                      </h3>

                      <p className="mt-3 text-parchment-dim">
                        By {submission.author_name}
                      </p>

                      <p className="mt-1 text-sm text-parchment-dim/60">
                        {submission.email}
                      </p>
                    </div>

                    <span className="self-start rounded-full border border-gold/40 px-4 py-2 text-sm text-gold">
                      {submission.status}
                    </span>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="leading-7 text-parchment-dim">
                      {submission.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="mb-4 text-sm text-parchment-dim/60">
                      Manuscript
                    </p>

                    {submission.manuscript_path ? (
                      <motion.button
                        onClick={() =>
                          downloadManuscript(
                            submission.id,
                            submission.manuscript_path!
                          )
                        }
                        disabled={downloadingId === submission.id}
                        className="inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 font-semibold text-black transition hover:bg-gold-bright disabled:opacity-50"
                        whileHover={
                          downloadingId === submission.id ? {} : { y: -2, scale: 1.03 }
                        }
                        whileTap={{ scale: 0.97 }}
                      >
                        📄{" "}
                        {downloadingId === submission.id
                          ? "Preparing Download..."
                          : "Download Manuscript"}
                      </motion.button>
                    ) : (
                      <p className="text-sm text-parchment-dim/50">
                        No manuscript attached.
                      </p>
                    )}
                  </div>

                  <p className="mt-6 text-xs text-parchment-dim/40">
                    Submitted{" "}
                    {new Date(submission.created_at).toLocaleDateString()}
                  </p>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <SiteFooter tagline="Secure Administration Area" compact copyright={false} />
    </main>
  );
}
