import { useEffect, useState } from 'react'
import { ArrowLeft, Edit3, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api'

const reasons = [
  { value: 'incorrect_question', label: 'Question is wrong' },
  { value: 'incorrect_options', label: 'Options are wrong' },
  { value: 'incorrect_answer', label: 'Answer is wrong' },
  { value: 'other', label: 'Other' },
]

const DailyStreakReportsPage = () => {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null)
  const [reason, setReason] = useState('incorrect_question')
  const [details, setDetails] = useState('')
  const [saving, setSaving] = useState(false)

  const loadReports = async () => {
    setLoading(true)
    try {
      const result = await apiRequest('/api/daily-streak/reports', { cache: 'no-store' })
      setReports(Array.isArray(result.reports) ? result.reports : [])
    } catch (requestError) {
      setError(requestError.message || 'Could not load your reports.')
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

  const startEdit = (report) => {
    setEditing(report)
    setReason(report.reason || 'incorrect_question')
    setDetails(report.details || '')
  }

  const saveEdit = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      const result = await apiRequest(`/api/daily-streak/reports/${encodeURIComponent(editing._id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ reason, details }),
      })
      setReports((current) => current.map((item) => (
        item._id === editing._id ? { ...item, ...result.report } : item
      )))
      setEditing(null)
    } catch (requestError) {
      setError(requestError.message || 'Could not update the report.')
    } finally {
      setSaving(false)
    }
  }

  const deleteReport = async (id) => {
    if (!window.confirm('Delete this report?')) return
    try {
      await apiRequest(`/api/daily-streak/reports/${encodeURIComponent(id)}`, { method: 'DELETE' })
      setReports((current) => current.filter((report) => report._id !== id))
    } catch (requestError) {
      setError(requestError.message || 'Could not delete the report.')
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_55%,#fff1f2_100%)] px-3 py-5 sm:px-6 sm:py-8 lg:px-10">
      <section className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200 bg-white p-4 shadow-xl sm:rounded-[2rem] sm:p-6 md:p-8">
        <Link to="/daily-streak" className="inline-flex min-h-10 items-center gap-2 text-sm font-black text-slate-600 hover:text-cyan-700">
          <ArrowLeft size={16} /> Back to Daily Streak
        </Link>

        <div className="mt-5 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-rose-600">Student reports</p>
            <h1 className="mt-2 break-words font-serif text-3xl leading-tight text-slate-950 sm:text-4xl md:text-5xl">Daily Streak reports</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Track your submitted question reports and admin responses.</p>
          </div>
          <span className="w-fit shrink-0 rounded-full bg-rose-50 px-3 py-2 text-xs font-black text-rose-700">{reports.length} total</span>
        </div>

        {error && <p className="mt-5 break-words rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">{error}</p>}

        {loading ? (
          <p className="mt-6 rounded-2xl bg-slate-50 p-6 text-center text-sm text-slate-500 sm:p-8">Loading reports...</p>
        ) : reports.length ? (
          <div className="mt-6 grid min-w-0 gap-4">
            {reports.map((report) => {
              const question = report.questionId || {}
              const topic = question.objectiveType?.topic
              const chapter = topic?.chapter

              return (
                <article key={report._id} className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:rounded-3xl sm:p-5">
                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="break-words text-base font-black leading-6 text-slate-950 sm:text-lg">{question.question || 'Question unavailable'}</p>
                      <p className="mt-2 break-words text-xs font-black uppercase tracking-wider text-rose-700">
                        {reasons.find((item) => item.value === report.reason)?.label || report.reason} · {report.localDate || 'Daily Streak'}
                      </p>
                    </div>
                    <span className={`w-fit shrink-0 rounded-full px-3 py-1 text-[10px] font-black uppercase ${report.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {report.status}
                    </span>
                  </div>

                  <div className="mt-4 flex min-w-0 flex-col gap-2 text-xs font-bold sm:flex-row sm:flex-wrap">
                    <span className="break-words rounded-lg bg-cyan-50 px-3 py-1.5 text-cyan-800">{chapter?.number ? `Chapter ${chapter.number}: ` : 'Chapter: '}{chapter?.name || 'N/A'}</span>
                    <span className="break-words rounded-lg bg-white px-3 py-1.5 text-slate-600">Topic: {topic?.name || 'N/A'}</span>
                  </div>

                  {report.details && <p className="mt-3 break-words rounded-xl bg-white px-3 py-2 text-sm leading-6 text-slate-600"><strong>Your message:</strong> {report.details}</p>}
                  {report.resolutionMessage && <p className="mt-3 break-words rounded-xl bg-emerald-50 px-3 py-3 text-sm leading-6 text-emerald-800"><strong>Admin response:</strong> {report.resolutionMessage}</p>}

                  {report.status === 'open' && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" onClick={() => startEdit(report)} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-black text-slate-700">
                        <Edit3 size={14} /> Edit
                      </button>
                      <button type="button" onClick={() => deleteReport(report._id)} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-black text-rose-700">
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500 sm:rounded-3xl sm:p-8">You have not submitted any Daily Streak reports.</div>
        )}
      </section>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 sm:p-4">
          <form onSubmit={saveEdit} className="my-auto w-full max-w-lg rounded-2xl bg-white p-4 shadow-2xl sm:rounded-3xl sm:p-6">
            <p className="text-xs font-black uppercase tracking-wider text-rose-600">Edit report</p>
            <h2 className="mt-2 text-xl font-black text-slate-950 sm:text-2xl">Update your report</h2>
            <div className="mt-5 grid gap-2">
              {reasons.map((item) => (
                <button key={item.value} type="button" onClick={() => setReason(item.value)} className={`min-h-11 rounded-xl border px-3 py-2 text-left text-sm font-bold ${reason === item.value ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-200 text-slate-700'}`}>
                  {item.label}
                </button>
              ))}
            </div>
            <textarea value={details} onChange={(event) => setDetails(event.target.value)} rows={4} maxLength={1000} className="mt-4 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-rose-400" placeholder="Explain the issue..." />
            <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row">
              <button type="button" onClick={() => setEditing(null)} className="h-11 flex-1 rounded-xl border border-slate-200 font-bold text-slate-700">Cancel</button>
              <button type="submit" disabled={saving} className="h-11 flex-1 rounded-xl bg-rose-600 font-black text-white disabled:opacity-50">{saving ? 'Saving...' : 'Save changes'}</button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

export default DailyStreakReportsPage
