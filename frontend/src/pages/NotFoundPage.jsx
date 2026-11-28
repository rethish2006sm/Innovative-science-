import { Link } from 'react-router-dom'
import { ArrowLeft, Home, SearchX } from 'lucide-react'

const NotFoundPage = () => (
  <main className="grid min-h-[calc(100vh-8rem)] place-items-center bg-slate-50 px-4 py-16 text-center">
    <section className="w-full max-w-lg rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-12">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-cyan-50 text-cyan-600">
        <SearchX className="h-10 w-10" />
      </div>
      <p className="mt-6 text-sm font-black uppercase tracking-[0.28em] text-cyan-600">Error 404</p>
      <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Page not found</h1>
      <p className="mt-3 text-sm leading-6 text-slate-500">The page you are looking for does not exist or the link may be incorrect.</p>
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <button type="button" onClick={() => window.history.back()} className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-5 text-sm font-black text-slate-700 transition hover:bg-slate-50"><ArrowLeft className="h-4 w-4" /> Go back</button>
        <Link to="/" className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 text-sm font-black text-white transition hover:bg-cyan-700"><Home className="h-4 w-4" /> Go home</Link>
      </div>
    </section>
  </main>
)

export default NotFoundPage
