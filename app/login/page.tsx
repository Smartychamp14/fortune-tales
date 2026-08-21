"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { SiteNav } from "../_components/site-nav";
import { SiteFooter } from "../_components/site-footer";
import { Eyebrow, Flourish, AmbientGlow } from "../_components/chapter";

export default function LoginPage() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const supabase = createClient();

    try {
      if (isLogin) {
        /* ========================= LOGIN ========================= */

        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          setMessage(error.message);
          setLoading(false);
          return;
        }

        setMessage("Login successful! Welcome back. 📚✨");

        // Refresh Next.js so proxy/server receives the new session.
        router.refresh();

        setTimeout(() => {
          router.push("/");
        }, 700);
      } else {
        /* ========================= SIGN UP ========================= */

        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: name.trim(),
            },
          },
        });

        if (error) {
          setMessage(error.message);
          setLoading(false);
          return;
        }

        setMessage(
          "Account created! Check your email to verify your account. 📧✨"
        );
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-ink text-parchment">
      <SiteNav
        compact
        links={[]}
        action={{ label: "← Back to Website", href: "/" }}
      />

      <section className="relative flex min-h-[calc(100vh-90px)] items-center justify-center overflow-hidden px-6 py-16">
        <AmbientGlow />

        <motion.div
          className="relative w-full max-w-md"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Heading */}
          <div className="mb-10 text-center">
            <Eyebrow>Fortune Tales</Eyebrow>

            <AnimatePresence mode="wait">
              <motion.h1
                key={isLogin ? "login-title" : "signup-title"}
                className="mt-4 font-serif text-4xl md:text-5xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                {isLogin ? "Welcome Back" : "Create Your Account"}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={isLogin ? "login-sub" : "signup-sub"}
                className="mt-4 text-parchment-dim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.05 }}
              >
                {isLogin
                  ? "Sign in to your Fortune Tales account."
                  : "Join the Fortune Tales community."}
              </motion.p>
            </AnimatePresence>

            <Flourish />
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-gold/10 bg-ink-panel p-8 shadow-xl md:p-10"
            layout
          >
            <AnimatePresence initial={false}>
              {!isLogin && (
                <motion.div
                  className="mb-6 overflow-hidden"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="mb-2 block text-sm text-gold">
                    Your Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    disabled={loading}
                    className="w-full rounded-full border border-white/10 bg-ink px-5 py-4 text-white outline-none transition focus:border-gold"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mb-6">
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
            </div>

            <div className="mb-7">
              <label className="mb-2 block text-sm text-gold">
                Password
              </label>

              <motion.input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                minLength={6}
                disabled={loading}
                className="w-full rounded-full border border-white/10 bg-ink px-5 py-4 text-white outline-none transition focus:border-gold"
                whileFocus={{ scale: 1.01 }}
              />

              {!isLogin && (
                <p className="mt-2 text-xs text-parchment-dim/60">
                  Password must contain at least 6 characters.
                </p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-gold py-4 font-semibold text-black transition hover:bg-gold-bright disabled:opacity-50"
              whileHover={!loading ? { y: -3, scale: 1.03 } : {}}
              whileTap={!loading ? { scale: 0.97 } : {}}
            >
              {loading
                ? "Please wait..."
                : isLogin
                ? "Log In"
                : "Create Account"}
            </motion.button>

            <AnimatePresence>
              {message && (
                <motion.p
                  className="mt-6 text-center text-sm text-gold"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>

          {/* Switch */}
          <div className="mt-7 text-center">
            <p className="text-sm text-parchment-dim">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setMessage("");
                }}
                className="ml-2 text-gold transition hover:text-gold-bright"
              >
                {isLogin ? "Sign Up" : "Log In"}
              </button>
            </p>
          </div>
        </motion.div>
      </section>

      <SiteFooter compact copyright={false} />
    </main>
  );
}
