import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Atom,
  CheckCircle2,
  Dna,
  Eye,
  EyeOff,
  FlaskConical,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getStoredAuth } from "../authStorage";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const isProfileComplete = (profile = {}) =>
  Boolean(
    profile.name?.trim() &&
      /^\d{10}$/.test(profile.phoneNumber || "") &&
      profile.dateOfBirth &&
      profile.gender &&
      profile.bloodGroup &&
      profile.state === "Maharashtra" &&
      profile.city &&
      profile.area?.trim() &&
      profile.schoolName?.trim() &&
      profile.finalExamPercentage !== null &&
      profile.finalExamPercentage !== undefined &&
      profile.finalExamPercentage !== "",
  );

/* Wave loader — new loading effect */
const LoadingDots = ({ light = false }) => (
  <span className="inline-flex items-end gap-1" aria-label="Loading">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        animate={{ y: [0, -5, 0], opacity: [0.35, 1, 0.35] }}
        transition={{
          duration: 0.7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.12,
        }}
        className={`h-1.5 w-1.5 rounded-full ${
          light ? "bg-white" : "bg-emerald-500"
        }`}
      />
    ))}
  </span>
);

/* Indeterminate shimmer bar — new loading effect */
const ShimmerBar = () => (
  <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: 4 }}
    exit={{ opacity: 0, height: 0 }}
    className="mt-2 w-full overflow-hidden rounded-full bg-emerald-100"
  >
    <motion.div
      animate={{ x: ["-120%", "220%"] }}
      transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
      className="h-full w-1/2 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500"
    />
  </motion.div>
);

const GoogleIcon = () => (
  <svg aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M21.35 12.27c0-.71-.06-1.39-.18-2.05H12v3.88h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.15c1.85-1.7 2.9-4.2 2.9-7.22Z"
    />
    <path
      fill="#34A853"
      d="M12 21.7c2.65 0 4.87-.88 6.45-2.39l-3.15-2.45c-.87.58-1.98.93-3.3.93-2.54 0-4.69-1.72-5.46-4.03H3.28v2.53A9.74 9.74 0 0 0 12 21.7Z"
    />
    <path
      fill="#FBBC05"
      d="M6.54 13.76A5.86 5.86 0 0 1 6.23 12c0-.61.1-1.2.31-1.76V7.71H3.28A9.73 9.73 0 0 0 2.25 12c0 1.57.38 3.05 1.03 4.29l3.26-2.53Z"
    />
    <path
      fill="#EA4335"
      d="M12 6.21c1.45 0 2.75.5 3.77 1.48l2.83-2.83C16.87 3.29 14.65 2.3 12 2.3a9.74 9.74 0 0 0-8.72 5.41l3.26 2.53C7.31 7.93 9.46 6.21 12 6.21Z"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const Signinpage = () => {
  const navigate = useNavigate();
  const {
    signIn,
    signInWithGoogle,
    resetPassword,
    authLoading,
    error: authError,
  } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetStatus, setResetStatus] = useState("");
  const [isResetLoading, setIsResetLoading] = useState(false);

  /* GPU cursor spotlight for the showcase panel */
  const mouseX = useMotionValue(300);
  const mouseY = useMotionValue(300);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 26 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 26 });
  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${smoothX}px ${smoothY}px, rgba(16,185,129,0.18), transparent 72%)`;

  const handlePanelMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const openForgotPassword = () => {
    setResetEmail(form.email.trim());
    setResetError("");
    setResetStatus("");
    setIsForgotOpen(true);
  };

  const closeForgotPassword = () => setIsForgotOpen(false);

  const handlePasswordReset = async (event) => {
    event.preventDefault();
    setResetError("");
    setResetStatus("");
    setIsResetLoading(true);

    try {
      await resetPassword(resetEmail.trim());
      setResetStatus(
        "Password reset email sent. Check your inbox and spam folder.",
      );
    } catch (resetActionError) {
      setResetError(
        resetActionError.message || "Could not send the password reset email.",
      );
    } finally {
      setIsResetLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await signIn(form.email.trim(), form.password);
      const profile = getStoredAuth()?.user || {};
      navigate(isProfileComplete(profile) ? "/" : "/complete-profile", {
        replace: true,
      });
    } catch (err) {
      setError(err.message || authError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setIsGoogleLoading(true);

    try {
      await signInWithGoogle();
      const profile = getStoredAuth()?.user || {};
      navigate(isProfileComplete(profile) ? "/" : "/complete-profile", {
        replace: true,
      });
    } catch (err) {
      setError(err.message || authError);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const isBusy = isLoading || authLoading || isGoogleLoading;

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.055, delayChildren: 0.08 },
    },
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative flex min-h-[calc(100dvh-4.5rem)] w-full items-center justify-center overflow-hidden bg-white px-3 py-6 sm:px-6 sm:py-10 lg:min-h-[calc(100dvh-5rem)] lg:px-8">
      {/* ---------- Ambient background (static, cheap) ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-28 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -bottom-28 -right-24 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-100/60 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>

      {/* ---------- Main card ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.25)] sm:rounded-[32px] lg:grid-cols-2"
      >
        {/* ================= LEFT: SHOWCASE (desktop only) ================= */}
        <div
          onMouseMove={handlePanelMouseMove}
          className="relative hidden flex-col justify-between overflow-hidden border-r border-slate-200/70 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/90 p-8 lg:flex xl:p-11"
        >
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,#d1fae5_1px,transparent_1px),linear-gradient(to_bottom,#d1fae5_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]"
          />

          {/* Brand row */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700 shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Innovative Science
            </div>
            <span className="font-mono text-[11px] font-semibold text-slate-400">
              v2.6 · LAB
            </span>
          </div>

          {/* Orbital showcase */}
          <div className="relative z-10 my-8 flex flex-col items-center">
            <div className="relative grid h-60 w-60 place-items-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-emerald-300/80 will-change-transform"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.8)]" />
              </motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-teal-300/70 will-change-transform"
              >
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.9)]" />
              </motion.div>

              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative grid h-24 w-24 place-items-center rounded-[28px] border border-white bg-white/90 shadow-[0_18px_40px_-12px_rgba(16,185,129,0.45)] backdrop-blur will-change-transform"
              >
                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-emerald-500/10 to-teal-500/10" />
                <Dna
                  className="relative h-11 w-11 text-emerald-600"
                  strokeWidth={1.75}
                />
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-8 top-8 flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-2 text-xs font-semibold text-slate-700 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)] backdrop-blur will-change-transform"
              >
                <Atom className="h-4 w-4 text-teal-500" />
                Objectives
              </motion.div>

              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute -right-7 bottom-9 flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-2 text-xs font-semibold text-slate-700 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)] backdrop-blur will-change-transform"
              >
                <FlaskConical className="h-4 w-4 text-emerald-500" />
                Smart Assessments
              </motion.div>

              <motion.div
                animate={{ y: [3, -3, 3] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="absolute -left-4 bottom-2 flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-2 text-xs font-semibold text-slate-700 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)] backdrop-blur will-change-transform"
              >
                <GraduationCap className="h-4 w-4 text-cyan-500" />
                Progress Tracking
              </motion.div>
            </div>

            <div className="mt-7 text-center">
              <h2 className="text-[26px] font-extrabold leading-tight tracking-tight text-slate-900">
                Explore science beyond textbooks.
              </h2>
              <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-slate-500">
                Sign in to access chapter-wise learning, practice tests, previous year questions, progress tracking, leaderboards and more with Innovative Science.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 grid w-full max-w-sm grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-white/80 py-3.5 shadow-sm backdrop-blur">
              {[
                { value: "100+", label: "Students" },
                { value: "1200+", label: "Objective questions" },
                { value: "4.9★", label: "Rating" },
              ].map((stat) => (
                <div key={stat.label} className="px-2 text-center">
                  <p className="text-base font-extrabold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-slate-200/80 pt-5 text-[11px] font-medium text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Encrypted student authentication
            </div>
            <span className="text-emerald-600">Maharashtra Board Ready</span>
          </div>
        </div>

        {/* ================= RIGHT: FORM ================= */}
        <motion.form
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit}
          className="flex min-w-0 flex-col justify-center px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10 xl:px-14"
        >
          {/* Header */}
          <motion.div variants={staggerItem} className="text-center lg:text-left">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30 lg:mx-0">
              <Dna className="h-6 w-6" strokeWidth={2} />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px]">
              Welcome back
            </h1>
            <p className="mt-1.5 text-xs font-medium text-slate-500 sm:text-sm">
              Sign in to continue to Innovative Science.
            </p>
          </motion.div>

          {/* Google */}
          <motion.div variants={staggerItem} className="mt-6">
            <motion.button
              whileHover={{ y: isBusy ? 0 : -1 }}
              whileTap={{ scale: isBusy ? 1 : 0.985 }}
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isBusy}
              className="flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isGoogleLoading ? (
                <span className="flex items-center gap-2 text-emerald-600">
                  <LoadingDots />
                  <span>Connecting…</span>
                </span>
              ) : (
                <>
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={staggerItem}
            className="my-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400"
          >
            <span className="h-px flex-1 bg-slate-200" />
            <span>or with email</span>
            <span className="h-px flex-1 bg-slate-200" />
          </motion.div>

          {/* Inputs */}
          <div className="grid gap-4">
            <motion.div variants={staggerItem} className="grid gap-1.5">
              <label
                htmlFor="signin-email"
                className="text-xs font-semibold text-slate-700 sm:text-sm"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="signin-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  required
                  autoComplete="email"
                  placeholder="student@science.edu"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="signin-password"
                  className="text-xs font-semibold text-slate-700 sm:text-sm"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={openForgotPassword}
                  className="text-xs font-semibold text-emerald-600 transition-colors hover:text-teal-600"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="signin-password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-10 pr-12 text-sm font-medium text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Error */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="auth-error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-3.5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-600"
              >
                <AlertCircle className="mt-px h-4 w-4 shrink-0" />
                <span className="line-clamp-2">{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.div variants={staggerItem} className="mt-6">
            <motion.button
              whileHover={{ scale: isBusy ? 1 : 1.01 }}
              whileTap={{ scale: isBusy ? 1 : 0.985 }}
              type="submit"
              disabled={isBusy}
              className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-shadow hover:shadow-xl hover:shadow-emerald-500/35 disabled:cursor-not-allowed disabled:opacity-80"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              {isLoading || authLoading ? (
                <span className="flex items-center gap-2">
                  <LoadingDots light />
                  <span>Signing you in…</span>
                </span>
              ) : (
                <>
                  <span>Sign in to Dashboard</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </motion.button>

            <AnimatePresence>
              {(isLoading || authLoading) && <ShimmerBar />}
            </AnimatePresence>
          </motion.div>

          {/* Footer */}
          <motion.p
            variants={staggerItem}
            className="mt-6 text-center text-xs font-medium text-slate-500 sm:text-sm"
          >
            New to Innovative Science?{" "}
            <Link
              to="/signup"
              className="font-bold text-emerald-600 underline-offset-4 transition-colors hover:text-teal-600 hover:underline"
            >
              Create an account
            </Link>
          </motion.p>

          <motion.p
            variants={staggerItem}
            className="mt-4 text-center text-[11px] leading-relaxed text-slate-400"
          >
            By signing in, you agree to our{" "}
            <Link to="/terms" className="font-semibold text-slate-500 hover:text-emerald-600 hover:underline">Terms &amp; Conditions</Link>{" "}
            and{" "}
            <Link to="/privacy" className="font-semibold text-slate-500 hover:text-emerald-600 hover:underline">Privacy Policy</Link>.
          </motion.p>
        </motion.form>
      </motion.div>

      {/* ================= FORGOT PASSWORD MODAL ================= */}
      <AnimatePresence>
        {isForgotOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 px-4 backdrop-blur-sm"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={handlePasswordReset}
              className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Reset password
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    Enter your registered email and we'll send a secure reset
                    link.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeForgotPassword}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close forgot password"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <label
                htmlFor="reset-email"
                className="grid gap-1.5 text-xs font-semibold text-slate-700 sm:text-sm"
              >
                <span>Email address</span>
                <input
                  id="reset-email"
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                  placeholder="student@science.edu"
                  className="h-12 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-medium text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </label>

              <AnimatePresence mode="wait">
                {resetError && (
                  <motion.div
                    key="reset-error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-600"
                  >
                    <AlertCircle className="mt-px h-4 w-4 shrink-0" />
                    <span>{resetError}</span>
                  </motion.div>
                )}
                {resetStatus && (
                  <motion.div
                    key="reset-status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-700"
                  >
                    <CheckCircle2 className="mt-px h-4 w-4 shrink-0" />
                    <span>{resetStatus}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={closeForgotPassword}
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isResetLoading}
                  className="inline-flex h-12 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition-shadow hover:shadow-lg hover:shadow-emerald-500/35 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isResetLoading ? (
                    <span className="flex items-center gap-2">
                      <LoadingDots light />
                      <span>Sending…</span>
                    </span>
                  ) : (
                    "Send link"
                  )}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Signinpage;
