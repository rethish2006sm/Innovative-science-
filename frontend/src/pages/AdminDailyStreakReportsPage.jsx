import { useEffect, useState } from 'react'
import { ArrowLeft, CheckCircle2, FileWarning } from 'lucide-react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api'

const reasons = [
  { value: 'incorrect_question', label: 'Question is wrong' },
  { value: 'incorrect_options', label: 'Options are wrong' },
  { value: 'incorrect_answer', label: 'Answer is wrong' },
  { value: 'other', label: 'Other' },
]

const AdminDailyStreakReportsPage = () => {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState({})
  const [savingId, setSavingId] = useState('')

  const loadReports = async () => {
    setLoading(true)
    try {
      const result = await apiRequest('/api/admin/daily-streak/reports', { cache: 'no-store' })
      setReports(Array.isArray(result.reports) ? result.reports : [])
    } catch (requestError) {
      setError(requestError.message || 'Could not load Daily Streak reports.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadReports() }, [])

  useEffect(() => {
    const refreshReports = () => loadReports()
    window.addEventListener('innovative-science-daily-report-created', refreshReports)
    window.addEventListener('innovative-science-daily-report-updated', refreshReports)
    window.addEventListener('innovative-science-daily-report-deleted', refreshReports)
    return () => {
      window.removeEventListener('innovative-science-daily-report-created', refreshReports)
      window.removeEventListener('innovative-science-daily-report-updated', refreshReports)
      window.removeEventListener('innovative-science-daily-report-deleted', refreshReports)
    }
  }, [])

  const correctReport = async (report) => {
    const text = String(message[report._id] || '').trim()
    if (!text) return
    setSavingId(report._id)
    setError('')
    try {
      const result = await apiRequest(`/api/admin/daily-streak/reports/${encodeURIComponent(report._id)}/correct`, {
        method: 'PATCH',
        body: JSON.stringify({ message: text }),
      })
      setReports((current) => current.map((item) => item._id === report._id ? { ...item, ...result.report } : item))
      setMessage((current) => ({ ...current, [report._id]: '' }))
    } catch (requestError) {
      setError(requestError.message || 'Could not correct the report.')
    } finally {
      setSavingId('')
    }
  }

  const openCount = reports.filter((report) => report.status === 'open').length

  return (
    <main className="min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_55%,#fff1f2_100%)] px-3 py-5 sm:px-6 sm:py-8 lg:px-10">
      <section className="mx-auto w-full max-w-5xl rounded-3xl border border-slate-200 bg-white p-4 shadow-xl sm:rounded-[2rem] sm:p-6 md:p-8">
        <Link to="/daily-streak" className="inline-flex min-h-10 items-center gap-2 text-sm font-black text-slate-600 hover:text-rose-700">
          <ArrowLeft size={16} /> Back to Daily Streak
        </Link>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-rose-600">Admin reports</p>
            <h1 className="mt-2 font-serif text-3xl leading-tight text-slate-950 sm:text-4xl md:text-5xl">Daily Streak reports</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">Review student reports, send corrections, and notify students.</p>
          </div>
          <div className="flex w-fit gap-2 text-xs font-black">
            <span className="rounded-full bg-rose-50 px-3 py-2 text-rose-700">{reports.length} total</span>
            <span className="rounded-full bg-amber-50 px-3 py-2 text-amber-700">{openCount} open</span>
          </div>
        </div>

        {error && <p className="mt-5 rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">{error}</p>}

        {loading ? (
          <p className="mt-6 rounded-2xl bg-slate-50 p-8 text-center text-sm text-slate-500">Loading reports...</p>
        ) : reports.length ? (
          <div className="mt-6 grid gap-4">
            {reports.map((report) => {
              const question = report.questionId || {}
              const topic = question.objectiveType?.topic
              const chapter = topic?.chapter
              const isOpen = report.status === 'open'

              return (
                <article key={report._id} className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:rounded-3xl sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-base font-black text-slate-950 sm:text-lg">{report.user?.name || 'Student'}</p>
                      <p className="mt-1 break-words text-xs text-slate-500">{report.user?.email || 'No email'} · {report.localDate || 'Daily Streak'}</p>
                    </div>
                    <span className={`w-fit rounded-full px-3 py-1 text-[10px] font-black uppercase ${isOpen ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>{report.status}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                    <span className="break-words rounded-lg bg-cyan-50 px-3 py-1.5 text-cyan-800">{chapter?.number ? `Chapter ${chapter.number}: ` : 'Chapter: '}{chapter?.name || 'N/A'}</span>
                    <span className="break-words rounded-lg bg-white px-3 py-1.5 text-slate-600">Topic: {topic?.name || 'N/A'}</span>
                    <span className="rounded-lg bg-white px-3 py-1.5 text-rose-700">{reasons.find((item) => item.value === report.reason)?.label || report.reason}</span>
                  </div>

                  <div className="mt-3 rounded-xl bg-white p-3">
                    <p className="break-words font-black leading-6 text-slate-900">{question.question || 'Question unavailable'}</p>
                    <p className="mt-2 break-words text-sm leading-6 text-slate-600"><strong>Student message:</strong> {report.details || 'No message provided.'}</p>
                  </div>

                  {isOpen ? (
                    <div className="mt-3 rounded-xl border border-cyan-100 bg-cyan-50/60 p-3">
                      <textarea rows={3} value={message[report._id] || ''} onChange={(event) => setMessage((current) => ({ ...current, [report._id]: event.target.value }))} placeholder="Write the correction message for this student..." className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-cyan-400" />
                      <button type="button" onClick={() => correctReport(report)} disabled={savingId === report._id || !String(message[report._id] || '').trim()} className="mt-2 inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-700 px-4 py-2 text-xs font-black text-white hover:bg-cyan-800 disabled:opacity-50">
                        <CheckCircle2 size={15} />
                        {savingId === report._id ? 'Sending...' : 'Correct report and notify student'}
                      </button>
                    </div>
                  ) : (
                    <p className="mt-3 break-words rounded-xl bg-emerald-50 px-3 py-3 text-sm leading-6 text-emerald-800"><strong>Correction sent:</strong> {report.resolutionMessage || 'This report was resolved.'}</p>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500"><FileWarning className="mx-auto mb-2 text-slate-400" />No Daily Streak reports yet.</div>
        )}
      </section>
    </main>
  )
}

export default AdminDailyStreakReportsPage
