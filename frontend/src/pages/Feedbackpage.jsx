import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  Sparkles,
  Star,
  Trash2,
  User,
} from "lucide-react";
import { apiRequest } from "../api";
import { getStoredAuth } from "../authStorage";
import { getFeedbackClientKey } from "../lib/feedbackClient";

const emptyForm = {
  name: "",
  email: "",
  message: "",
};

const RATING_LABELS = {
  1: "Needs work",
  2: "Could be better",
  3: "Pretty good",
  4: "Great",
  5: "Absolutely brilliant",
};

const formatFeedbackSourceLabel = (item = {}) => {
  if (item.sourceType === "topic") {
    return item.sourceLabel
      ? `Chapter: ${item.sourceLabel}`
      : "Chapter feedback";
  }

  if (item.sourceLabel) {
    return item.sourceLabel;
  }

  if (item.sourceType === "test") {
    return "Test feedback";
  }

  if (item.sourceType === "objective") {
    return "Practice feedback";
  }

  return "General feedback";
};

const FeedbackPage = () => {
  const auth = getStoredAuth();

  const [form, setForm] = useState(emptyForm);
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);

  const [myFeedback, setMyFeedback] = useState([]);

  const [myFeedbackLoading, setMyFeedbackLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* Prefill name / email from the signed-in user */
  useEffect(() => {
    setForm((current) => ({
      ...current,
      name: auth?.user?.name || current.name,
      email: auth?.user?.email || current.email,
    }));
  }, [auth?.user?.email, auth?.user?.name]);

  /* Load my feedback */
  useEffect(() => {
    let cancelled = false;

    const loadMyFeedback = async () => {
      if (!auth?.token) {
        setMyFeedback([]);
        return;
      }

      setMyFeedbackLoading(true);

      try {
        const data = await apiRequest("/api/feedback/me");
        if (!cancelled) {
          setMyFeedback(data.feedback || []);
        }
      } catch (fetchError) {
        if (!cancelled) {
          setMyFeedback([]);
        }
      } finally {
        if (!cancelled) {
          setMyFeedbackLoading(false);
        }
      }
    };

    loadMyFeedback();

    return () => {
      cancelled = true;
    };
  }, [auth?.token, success]);

  const starButtons = useMemo(() => [1, 2, 3, 4, 5], []);
  const displayRating = hoveredRating || rating;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await apiRequest("/api/feedback", {
        method: "POST",
        body: JSON.stringify({
          rating,
          name: auth?.user?.name || form.name,
          email: auth?.user?.email || form.email,
          message: form.message,
          clientKey: getFeedbackClientKey(),
        }),
      });

      setSuccess("Thanks a lot! Your feedback was sent to the admin.");
      setForm({
        name: auth?.user?.name || "",
        email: auth?.user?.email || "",
        message: "",
      });
      setRating(5);
      setHoveredRating(0);

      if (auth?.token) {
        const myData = await apiRequest("/api/feedback/me");
        setMyFeedback(myData.feedback || []);
      }

      window.dispatchEvent(
        new CustomEvent("innovative-science-progress-updated"),
      );
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const deleteMyFeedback = async (feedbackId) => {
    setDeletingId(feedbackId);
    setError("");
    setSuccess("");

    try {
      await apiRequest(`/api/feedback/${feedbackId}`, { method: "DELETE" });

      setMyFeedback((current) =>
        current.filter((item) => item.id !== feedbackId),
      );
      setSuccess("Feedback deleted successfully.");
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-50 px-3 py-6 sm:px-6 sm:py-12 lg:px-8">
      {/* ---------- Animations & decorative background ---------- */}
      <style>{`
        @keyframes fbFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fbFloat {
          0%, 100% { transform: translateY(0) }
          50%      { transform: translateY(-14px) }
        }
        @keyframes fbPop {
          0%   { transform: scale(0.85) }
          60%  { transform: scale(1.15) }
          100% { transform: scale(1) }
        }
        @keyframes fbShimmer {
          0%   { background-position: -400px 0 }
          100% { background-position: 400px 0 }
        }
        .fb-fade-up { animation: fbFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .fb-float   { animation: fbFloat 7s ease-in-out infinite; }
        .fb-pop     { animation: fbPop 0.35s ease-out; }
        .fb-skeleton {
          background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%);
          background-size: 400px 100%;
          animation: fbShimmer 1.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fb-fade-up, .fb-float, .fb-pop, .fb-skeleton { animation: none !important; }
        }
      `}</style>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="fb-float absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl" />
        <div
          className="fb-float absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl"
          style={{ animationDelay: "1.6s" }}
        />
        <div
          className="fb-float absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-amber-200/30 blur-3xl"
          style={{ animationDelay: "3.2s" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* ---------------- Header ---------------- */}
        <header className="fb-fade-up mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-emerald-700 shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Feedback wall
          </span>

          <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Your words shape{" "}
            <span className="relative whitespace-nowrap text-emerald-600">
              Innovative Science
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-emerald-300"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8c60-6 120-6 180-3s80 4 116 1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            Tap a star, drop a thought, and help us make the site better for
            every student. Great feedback may even be featured on the home page.
          </p>
        </header>

        {/* ---------------- Main grid ---------------- */}
        <div className="mx-auto mt-5 max-w-3xl sm:mt-10 lg:max-w-6xl lg:mt-8">
          {/* ================= LEFT COLUMN ================= */}
          <div className="grid gap-6 self-start lg:grid-cols-2 lg:items-start">
            {/* ---- Rating form ---- */}
            <div
              className="fb-fade-up rounded-[1.5rem] border border-white bg-white/90 p-4 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-8 lg:p-6"
              style={{ animationDelay: "0.08s" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-700">
                    Rated by you
                  </p>
                  <h2 className="mt-1 font-serif text-xl text-slate-950 sm:mt-1.5 sm:text-3xl">
                    Leave a quick rating
                  </h2>
                </div>

                {auth?.user?.name && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600">
                    <User className="h-3.5 w-3.5 text-emerald-600" />
                    {auth.user.name}
                  </span>
                )}
              </div>

              <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 lg:mt-4 lg:gap-4">
                {/* Stars */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 sm:p-4">
                  <p className="text-xs font-bold text-slate-600 sm:text-sm">
                    How would you rate this website?
                  </p>

                  <div className="mt-2 flex items-center gap-0.5 sm:mt-3 sm:gap-2">
                    {starButtons.map((value) => {
                      const active = value <= displayRating;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoveredRating(value)}
                          onMouseLeave={() => setHoveredRating(0)}
                          onFocus={() => setHoveredRating(value)}
                          onBlur={() => setHoveredRating(0)}
                          aria-label={`${value} star${value > 1 ? "s" : ""}`}
                          aria-pressed={rating === value}
                          className="group rounded-xl p-1 transition-transform duration-200 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                        >
                            <Star
                            className={`h-8 w-8 transition-all duration-200 sm:h-10 sm:w-10 ${
                              active
                                ? "fill-amber-400 text-amber-400 drop-shadow-[0_3px_10px_rgba(251,191,36,0.45)]"
                                : "fill-transparent text-slate-300 group-hover:text-amber-200"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <p
                    key={displayRating}
                    className="fb-pop mt-1.5 inline-flex items-center gap-2 text-xs font-bold text-amber-600 sm:mt-2 sm:text-sm"
                  >
                    {RATING_LABELS[displayRating]}
                    <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                      {displayRating}/5
                    </span>
                  </p>
                </div>

                {/* Message */}
                <label className="grid gap-2 text-sm font-bold text-slate-600">
                  Your message{" "}
                  <span className="font-medium text-slate-400">(optional)</span>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        message: event.target.value,
                      }))
                    }
                    placeholder="Tell us what you liked, what felt confusing, or what should be improved."
                    className="min-h-28 resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100 sm:min-h-0"
                  />
                </label>

                {/* Alerts */}
                {error && (
                  <div className="fb-fade-up flex items-start gap-2 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="fb-fade-up flex items-start gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{success}</span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 font-black text-white shadow-lg shadow-slate-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-emerald-500/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-slate-950"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send feedback
                      <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* ---- My feedback ---- */}
            <div
              className="fb-fade-up rounded-[2rem] border border-white bg-white/90 p-6 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:p-8 lg:p-6"
              style={{ animationDelay: "0.16s" }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
                    My feedback
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl text-slate-950">
                    Delete what you posted
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-slate-500">
                    Every entry saved under your account can be removed in one
                    tap.
                  </p>
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
                  {myFeedback.length}
                </span>
              </div>

              {myFeedbackLoading ? (
                <div className="mt-5 grid gap-3">
                  {[0, 1].map((key) => (
                    <div
                      key={key}
                      className="fb-skeleton h-24 rounded-[1.5rem]"
                    />
                  ))}
                </div>
              ) : !auth?.token ? (
                <div className="mt-5 rounded-[1.5rem] border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                  <p className="text-sm font-semibold text-slate-500">
                    Sign in to view and delete your own feedback.
                  </p>
                  <Link
                    to="/login"
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:bg-emerald-600"
                  >
                    Sign in
                  </Link>
                </div>
              ) : myFeedback.length ? (
                <div className="mt-5 grid gap-3">
                  {myFeedback.map((item, index) => (
                    <article
                      key={item.id}
                      className="fb-fade-up group rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-emerald-200 hover:bg-white hover:shadow-md"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                            {formatFeedbackSourceLabel(item)}
                          </p>

                          <div className="mt-2 flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, starIndex) => (
                              <Star
                                key={`${item.id}-star-${starIndex}`}
                                className={`h-4 w-4 ${
                                  starIndex < item.rating
                                    ? "fill-amber-400 text-amber-400"
                                    : "fill-transparent text-slate-300"
                                }`}
                              />
                            ))}
                          </div>

                          {item.message && (
                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                              {item.message}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteMyFeedback(item.id)}
                          disabled={deletingId === item.id}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-red-100 bg-white px-3 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {deletingId === item.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-[1.5rem] border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm font-semibold text-slate-500">
                  No feedback submitted yet.
                </div>
              )}
            </div>
          </div>

          {false && (
            <>
          {/* ================= RIGHT COLUMN ================= */}
          <div className="grid gap-6 self-start">
            {/* ---- Featured wall ---- */}
            <div
              className="fb-fade-up rounded-[2rem] border border-white bg-white/90 p-6 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:p-8"
              style={{ animationDelay: "0.12s" }}
            >
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Quote className="h-4 w-4" />
                </span>
                <h2 className="font-serif text-2xl text-slate-950 sm:text-3xl">
                  Featured wall
                </h2>
              </div>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Hand-picked messages the admin has chosen to highlight on the
                home page.
              </p>

              {loading ? (
                <div className="mt-5 grid gap-3">
                  {[0, 1, 2].map((key) => (
                    <div
                      key={key}
                      className="fb-skeleton h-32 rounded-[1.5rem]"
                    />
                  ))}
                </div>
              ) : featuredFeedback.length ? (
                <div className="mt-5 grid max-h-[560px] gap-3 overflow-y-auto pr-1">
                  {featuredFeedback.map((item, index) => (
                    <article
                      key={item.id}
                      className="fb-fade-up rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white hover:shadow-md"
                      style={{ animationDelay: `${index * 0.06}s` }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-black uppercase tracking-[0.18em] text-emerald-700">
                            {item.name}
                            {item.className ? ` • ${item.className}` : ""}
                          </p>
                          <p className="mt-1 truncate text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                            {formatFeedbackSourceLabel(item)}
                          </p>

                          <div className="mt-2 flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, starIndex) => (
                              <Star
                                key={`${item.id}-star-${starIndex}`}
                                className={`h-3.5 w-3.5 ${
                                  starIndex < item.rating
                                    ? "fill-amber-400 text-amber-400"
                                    : "fill-transparent text-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500 shadow-sm">
                          Featured
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-sm leading-7 ${
                          item.message
                            ? "whitespace-pre-wrap text-slate-600"
                            : "italic text-slate-400"
                        }`}
                      >
                        {item.message || "No written message, only stars."}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-[1.5rem] border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm font-semibold text-slate-500">
                  No featured feedback yet. Be the first to leave one.
                </div>
              )}
            </div>

            {/* ---- Reach us ---- */}
            <div
              className="fb-fade-up overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-6 shadow-sm sm:p-8"
              style={{ animationDelay: "0.2s" }}
            >
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-700">
                Other options
              </p>
              <h3 className="mt-1.5 font-serif text-2xl text-slate-950">
                Feedback, support, or a quick hello
              </h3>

              <div className="mt-5 grid gap-3">
                <a
                  href="https://wa.me/917304930375?text=Hello%20Sir%2C%20I%20want%20to%20share%20feedback%20about%20Innovative%20Science%202."
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:text-emerald-700 hover:shadow-md"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <MessageCircleMore className="h-4 w-4" />
                  </span>
                  WhatsApp feedback
                </a>

                <a
                  href="mailto:innovativesci2@gmail.com"
                  className="group inline-flex items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:text-emerald-700 hover:shadow-md"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  Email us
                </a>

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:text-emerald-700 hover:shadow-md"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                  Contact page
                </Link>
              </div>
            </div>
          </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeedbackPage;
