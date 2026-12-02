import { Link } from 'react-router-dom'

const SigninReminderModal = ({ onClose, onGoogleSignIn, googleLoading = false, error = '' }) => (
  <div
    onClick={onClose}
    className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-sm rounded-3xl border border-slate-200/80 bg-white/95 p-6 text-center shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close sign in reminder"
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 ring-1 ring-inset ring-cyan-500/15">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
          />
        </svg>
      </div>

      <h2 className="mt-4 text-lg font-semibold tracking-tight text-slate-900">
        Sign in to continue
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
        Sign in to explore all learning features.
      </p>

      <button
        type="button"
        onClick={onGoogleSignIn}
        disabled={googleLoading}
        className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-wait disabled:opacity-60"
      >
        <span className="grid h-5 w-5 place-items-center rounded-full border border-slate-200 text-xs font-black text-blue-600" aria-hidden="true">G</span>
        {googleLoading ? 'Connecting to Google…' : 'Continue with Google'}
      </button>

      {error && <p className="mt-3 text-xs font-medium text-rose-600">{error}</p>}

      <div className="mt-3 flex items-center gap-2.5">
        <Link
          to="/signup"
          onClick={onClose}
          className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Sign up
        </Link>
        <Link
          to="/signin"
          onClick={onClose}
          className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
        >
          Sign in
        </Link>
      </div>
    </div>
  </div>
)

export default SigninReminderModal
