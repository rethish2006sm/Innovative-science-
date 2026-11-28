import { Link } from 'react-router-dom'
import { ShieldAlert, ArrowLeft } from 'lucide-react'
import { clearBannedUser, getBannedUser } from '../authStorage'

// Replace with Sir's actual WhatsApp number (country code + number, no '+' or spaces)
const SIR_WHATSAPP_NUMBER = '7304930375'

const YouAreBannedPage = () => {
  const ban = getBannedUser() || {}
  const expires = ban.expiresAt
    ? new Date(ban.expiresAt).toLocaleString('en-IN', {
        dateStyle: 'long',
        timeStyle: 'short',
      })
    : ''

  const whatsappMessage = encodeURIComponent(
    `Hello Sir, my Innovative Science account is restricted.\nName: ${ban.name || 'Student'}\nEmail: ${ban.email || 'Not available'}\nReason shown: ${ban.reason || 'Not specified'}\nPlease help me review this.`
  )
  const whatsappUrl = `https://wa.me/${SIR_WHATSAPP_NUMBER}?text=${whatsappMessage}`

  return (
    <main className="flex min-h-[calc(100vh-6rem)] w-full items-center justify-center overflow-y-auto bg-slate-50 px-4 py-8 text-center text-slate-900 select-none sm:py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/70 sm:max-w-lg sm:p-9 md:p-10">
        {/* Alert Icon */}
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-red-100 bg-red-50 text-red-600 sm:h-16 sm:w-16">
          <ShieldAlert className="h-7 w-7 sm:h-8 sm:w-8" />
        </div>

        {/* Heading */}
        <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.25em] text-red-600 sm:mt-5 sm:text-xs">
          Account Restricted
        </p>
        <h1 className="mt-1.5 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
          You are banned
        </h1>
        <p className="mt-2.5 text-xs leading-relaxed text-slate-500 sm:mt-3 sm:text-sm">
          You cannot access Innovative Science with this account while the restriction is active.
        </p>

        {/* Ban Details */}
        {ban.reason && (
          <div className="mt-4 rounded-2xl border border-red-100 bg-red-50/80 px-4 py-2.5 text-xs font-semibold text-red-700 sm:mt-5 sm:text-sm">
            Reason: {ban.reason}
          </div>
        )}

        {expires && (
          <p className="mt-3 text-xs font-semibold text-slate-500 sm:text-sm">
            Temporary ban ends: <span className="text-slate-700">{expires}</span>
          </p>
        )}

        <p className="mt-4 text-xs text-slate-400 sm:mt-5">
          Please contact Sir if you believe this restriction is a mistake.
        </p>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1ebe5d] active:scale-[0.99] sm:h-12"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
            >
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.473 1.331 4.986L2 22l5.182-1.359a9.927 9.927 0 0 0 4.849 1.26h.004c5.515 0 9.968-4.453 9.968-9.969A9.936 9.936 0 0 0 19.08 4.92 9.903 9.903 0 0 0 12.031 2Zm5.822 14.274c-.246.693-1.432 1.326-1.988 1.408-.514.076-1.164.108-1.878-.118-.433-.138-.989-.322-1.701-.63-2.993-1.292-4.948-4.306-5.098-4.506-.149-.2-1.217-1.619-1.217-3.088 0-1.469.77-2.191 1.043-2.49.273-.299.596-.374.795-.374.199 0 .398.002.572.01.183.009.429-.07.671.512.248.597.845 2.066.919 2.216.075.149.124.323.025.523-.1.199-.149.323-.298.498-.149.174-.314.389-.448.523-.149.149-.304.311-.131.609.174.299.772 1.274 1.658 2.063 1.139 1.015 2.099 1.33 2.398 1.479.298.149.472.124.646-.075.174-.199.746-.871.945-1.17.199-.299.398-.249.671-.149.273.1 1.74.821 2.038.97.298.15.497.224.572.349.074.124.074.721-.172 1.414Z" />
            </svg>
            Contact Sir
          </a>

          <Link
            to="/signin"
            onClick={() => clearBannedUser()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-100 px-5 text-sm font-bold text-slate-800 transition hover:bg-slate-200/80 active:scale-[0.99] sm:h-12"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            Return to sign in
          </Link>
        </div>
      </section>
    </main>
  )
}

export default YouAreBannedPage
