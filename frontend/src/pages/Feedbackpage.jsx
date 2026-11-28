import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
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
  5: "Excellent",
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

  /* Load user's submitted feedback */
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
      } catch {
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
    if (!auth?.token) {
      setError("Please sign in before sending feedback.");
      return;
    }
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
    <section className="relative min-h-screen w-full overflow-x-hidden bg-slate-50 px-3.5 py-6 sm:px-6 sm:py-10 md:py-12 lg:px-8">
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
          60%  { transform: scale(1.12) }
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
        <div className="fb-float absolute -left-24 -top-24 h-56 w-56 rounded-full bg-emerald-300/30 blur-3xl sm:h-72 sm:w-72" />
        <div
          className="fb-float absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-sky-300/25 blur-3xl sm:h-80 sm:w-80"
          style={{ animationDelay: "1.6s" }}
        />
        <div
          className="fb-float absolute bottom-0 left-1/4 h-52 w-52 rounded-full bg-amber-200/30 blur-3xl sm:left-1/3 sm:h-64 sm:w-64"
          style={{ animationDelay: "3.2s" }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        {/* ---------------- Header ---------------- */}
        <header className="fb-fade-up mx-auto max-w-2xl px-1 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/85 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 shadow-sm backdrop-blur sm:px-4 sm:text-[11px]">
            Feedback
          </span>

          <h1 className="mt-4 font-serif text-[1.75rem] leading-[1.18] tracking-tight text-slate-950 sm:mt-5 sm:text-4xl lg:text-5xl">
            Your words shape{" "}
            <span className="relative inline-block text-emerald-600 sm:whitespace-nowrap">
              Innovative Science
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                className="absolute -bottom-1 left-0 h-2 w-full text-emerald-300 sm:-bottom-1.5 sm:h-2.5"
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

          <p className="mx-auto mt-3.5 max-w-lg text-sm leading-6 text-slate-600 sm:mt-5 sm:text-base sm:leading-7">
            Tap a star, drop a thought, and help us make the site better for
            every student.
          </p>
        </header>

        {/* ---------------- Main Responsive Grid ---------------- */}
        <div className="mx-auto mt-6 w-full max-w-2xl sm:mt-10 md:max-w-3xl lg:mt-10 lg:max-w-6xl">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:items-start lg:gap-8">
            {/* ================= LEFT CARD: RATING FORM ================= */}
            <div
              className="fb-fade-up min-w-0 w-full rounded-2xl border border-white bg-white/90 p-4 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-7 lg:p-8"
              style={{ animationDelay: "0.08s" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 sm:text-[11px]">
                    Rated by you
                  </p>
                  <h2 className="mt-1 font-serif text-xl text-slate-950 sm:mt-1.5 sm:text-2xl lg:text-3xl">
                    Leave a quick rating
                  </h2>
                </div>

                {auth?.user?.name && (
                  <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600">
                    <User className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span className="truncate">{auth.user.name}</span>
                  </span>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-4 grid gap-4 sm:mt-6 sm:gap-5"
              >
                {/* Stars Box */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 sm:p-4">
                  <p className="text-xs font-bold text-slate-600 sm:text-sm">
                    How would you rate this website?
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 sm:mt-3">
                    <div
                      className="flex flex-wrap items-center gap-0.5 sm:gap-1.5"
                      role="group"
                      aria-label="Star rating"
                    >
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
                            className="group inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl p-1 transition-transform duration-200 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:min-h-11 sm:min-w-11"
                          >
                            <Star
                              className={`h-7 w-7 transition-all duration-200 sm:h-9 sm:w-9 ${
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
                      className="fb-pop inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-amber-600 shadow-xs sm:text-sm"
                    >
                      <span>{RATING_LABELS[displayRating]}</span>
                      <span className="text-[11px] font-black uppercase tracking-[0.16em] text-slate-400">
                        {displayRating}/5
                      </span>
                    </p>
                  </div>
                </div>

                {/* Message Input */}
                <label className="grid gap-1.5 text-xs font-bold text-slate-600 sm:gap-2 sm:text-sm">
                  <span>
                    Your message{" "}
                    <span className="font-medium text-slate-400">
                      (optional)
                    </span>
                  </span>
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
                    className="min-h-28 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100 sm:px-4 sm:text-sm"
                  />
                </label>

                {/* Error Alert */}
                {error && (
                  <div
                    role="alert"
                    className="fb-fade-up flex items-start gap-2.5 rounded-2xl border border-red-100 bg-red-50 px-3.5 py-3 text-xs font-semibold text-red-700 sm:px-4 sm:text-sm"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="break-words">{error}</span>
                  </div>
                )}

                {/* Success Alert */}
                {success && (
                  <div
                    role="status"
                    className="fb-fade-up flex items-start gap-2.5 rounded-2xl border border-emerald-100 bg-emerald-50 px-3.5 py-3 text-xs font-semibold text-emerald-700 sm:px-4 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="break-words">{success}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting || !auth?.token}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 text-sm font-black text-white shadow-lg shadow-slate-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-emerald-500/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-slate-950 sm:text-base"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      {auth?.token ? "Send feedback" : "Sign in to send feedback"}
                      <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* ================= RIGHT CARD: MY FEEDBACK ================= */}
            <div
              className="fb-fade-up min-w-0 w-full rounded-2xl border border-white bg-white/95 p-4 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-7 lg:p-8"
              style={{ animationDelay: "0.16s" }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 sm:text-[11px]">
                    My feedback
                  </p>
                  <h2 className="mt-1 font-serif text-xl text-slate-950 sm:mt-1.5 sm:text-2xl lg:text-3xl">
                    Delete what you posted
                  </h2>
                </div>

                <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-slate-600">
                  {myFeedback.length}
                </span>
              </div>

              {myFeedbackLoading ? (
                <div className="mt-4 flex flex-col gap-3 sm:mt-5">
                  {[0, 1].map((key) => (
                    <div
                      key={key}
                      className="fb-skeleton h-24 w-full rounded-2xl sm:rounded-[1.5rem]"
                    />
                  ))}
                </div>
              ) : !auth?.token ? (
                <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-7 text-center sm:mt-5 sm:rounded-[1.5rem] sm:p-8">
                  <p className="text-sm font-semibold text-slate-500">
                    Sign in to view and delete your own feedback.
                  </p>
                  <Link
                    to="/login"
                    className="mt-3.5 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:bg-emerald-600"
                  >
                    Sign in
                  </Link>
                </div>
              ) : myFeedback.length ? (
                <div className="mt-4 flex flex-col gap-3 overflow-x-hidden sm:mt-6 sm:gap-3.5 lg:max-h-[540px] lg:overflow-y-auto lg:pr-1">
                  {myFeedback.map((item, index) => (
                    <article
                      key={item.id}
                      className="fb-fade-up min-w-0 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 transition-all duration-200 hover:border-emerald-200 hover:bg-white hover:shadow-md sm:rounded-[1.5rem] sm:p-5"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex min-w-0 flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="break-words text-[10px] font-black uppercase leading-relaxed tracking-[0.14em] text-slate-400 sm:text-xs sm:tracking-[0.18em]">
                            {formatFeedbackSourceLabel(item)}
                          </p>

                          <div
                            className="mt-2 flex items-center gap-0.5 sm:mt-2.5"
                            aria-label={`Rated ${item.rating} out of 5 stars`}
                          >
                            {Array.from({ length: 5 }).map((_, starIndex) => (
                              <Star
                                key={`${item.id}-star-${starIndex}`}
                                className={`h-4 w-4 sm:h-5 sm:w-5 ${
                                  starIndex < item.rating
                                    ? "fill-amber-400 text-amber-400"
                                    : "fill-transparent text-slate-300"
                                }`}
                              />
                            ))}
                          </div>

                          {item.message && (
                            <p className="mt-2 line-clamp-3 break-words text-sm leading-6 text-slate-600">
                              {item.message}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteMyFeedback(item.id)}
                          disabled={deletingId === item.id}
                          className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 text-xs font-black uppercase tracking-[0.16em] text-red-600 transition hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 sm:h-11 sm:w-auto sm:self-center"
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
                <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-7 text-center text-sm font-semibold text-slate-500 sm:mt-5 sm:rounded-[1.5rem] sm:p-8">
                  No feedback submitted yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedbackPage;
