import { useCallback, useEffect, useMemo, useState } from 'react'
import { BarChart3, CheckCircle2, ChevronLeft, Filter, RefreshCw, Search, Shield, Users, XCircle } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { apiRequest } from '../api'
import { getStoredAuth } from '../authStorage'

const typeLabel = (value) => String(value || 'Question').replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())

const Metric = ({ label, value, tone = 'slate' }) => (
  <div className={`rounded-2xl border p-4 ${tone === 'emerald' ? 'border-emerald-100 bg-emerald-50' : tone === 'rose' ? 'border-rose-100 bg-rose-50' : tone === 'amber' ? 'border-amber-100 bg-amber-50' : 'border-slate-200 bg-slate-50'}`}>
    <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">{label}</p>
    <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
  </div>
)

const AdminQuestionAnalysisPage = () => {
  const isAdmin = Boolean(getStoredAuth()?.user?.isAdmin)
  const [rows, setRows] = useState([])
  const [chapters, setChapters] = useState([])
  const [types, setTypes] = useState([])
  const [search, setSearch] = useState('')
  const [chapterId, setChapterId] = useState('')
  const [type, setType] = useState('')
  const [boardQuestion, setBoardQuestion] = useState('')
  const [attempted, setAttempted] = useState('')
  const [percentageFrom, setPercentageFrom] = useState('')
  const [percentageTo, setPercentageTo] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadAnalysis = useCallback(async () => {
    const from = percentageFrom === '' ? null : Number(percentageFrom)
    const to = percentageTo === '' ? null : Number(percentageTo)
    if (from !== null && (!Number.isInteger(from) || from < 0 || from > 100)) { setLoading(false); return }
    if (to !== null && (!Number.isInteger(to) || to < 0 || to > 100)) { setLoading(false); return }
    if (from !== null && to !== null && from > to) { setLoading(false); return }
    if (from !== null && to !== null && from > to) return
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams()
      if (search.trim()) params.set('search', search.trim())
      if (chapterId) params.set('chapterId', chapterId)
      if (type) params.set('objectiveType', type)
      if (boardQuestion) params.set('boardQuestion', boardQuestion)
      if (attempted) params.set('attempted', attempted)
      if (percentageFrom !== '') params.set('percentageFrom', percentageFrom)
      if (percentageTo !== '') params.set('percentageTo', percentageTo)
      const data = await apiRequest(`/api/admin/question-analysis?${params}`)
      setRows(Array.isArray(data.rows) ? data.rows : [])
      setChapters(Array.isArray(data.chapters) ? data.chapters : [])
      setTypes(Array.isArray(data.objectiveTypes) ? data.objectiveTypes : [])
    } catch (loadError) {
      setError(loadError.message || 'Could not load question analysis.')
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [attempted, boardQuestion, chapterId, percentageFrom, percentageTo, search, type])

  useEffect(() => {
    if (!isAdmin) return undefined
    const timer = setTimeout(loadAnalysis, 250)
    return () => clearTimeout(timer)
  }, [isAdmin, loadAnalysis])

  const summary = useMemo(() => ({
    total: rows.length,
    attempted: rows.filter((row) => row.attempted > 0).length,
    correct: rows.reduce((sum, row) => sum + Number(row.correct || 0), 0),
    wrong: rows.reduce((sum, row) => sum + Number(row.wrong || 0), 0),
  }), [rows])

  const clearFilters = () => {
    setSearch('')
    setChapterId('')
    setType('')
    setBoardQuestion('')
    setAttempted('')
    setPercentageFrom('')
    setPercentageTo('')
  }

  const percentageError = useMemo(() => {
    const from = percentageFrom === '' ? null : Number(percentageFrom)
    const to = percentageTo === '' ? null : Number(percentageTo)
    if (from !== null && (!Number.isInteger(from) || from < 0 || from > 100)) return 'From percentage must be a whole number from 0 to 100.'
    if (to !== null && (!Number.isInteger(to) || to < 0 || to > 100)) return 'To percentage must be a whole number from 0 to 100.'
    if (from !== null && to !== null && from > to) return 'From percentage cannot be greater than To percentage.'
    return ''
  }, [percentageFrom, percentageTo])

  if (!isAdmin) return <Navigate to="/" replace />

  return (
    <section className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.12),_transparent_34%),linear-gradient(180deg,#f8fafc_0%,#ffffff_52%,#ecfeff_100%)] px-3 py-4 sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-[0_30px_100px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:rounded-[2rem] sm:p-8">
        <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <Link to="/admin" className="inline-flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-slate-950"><ChevronLeft className="h-4 w-4" /> Back to admin</Link>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-[0.22em] text-violet-700"><Shield className="h-3.5 w-3.5" /> Admin only</div>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Question Analysis</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">See how students are performing on every question in the question bank.</p>
          </div>
          <button type="button" onClick={loadAnalysis} disabled={loading} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 text-sm font-bold text-white hover:bg-black disabled:opacity-60 sm:w-fit"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh</button>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Metric label="Questions available" value={summary.total} />
          <Metric label="Questions attempted" value={summary.attempted} tone="amber" />
          <Metric label="Correct responses" value={summary.correct} tone="emerald" />
          <Metric label="Wrong responses" value={summary.wrong} tone="rose" />
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:mt-7 sm:p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-black text-slate-700"><Filter className="h-4 w-4" /> Filters</div>
          <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(280px,1.5fr)_repeat(4,minmax(145px,1fr))]">
            <label className="relative block min-w-0"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search question..." className="h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-cyan-400" /></label>
            <select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none"><option value="">All chapters</option>{chapters.sort((a, b) => Number(a.number || 0) - Number(b.number || 0)).map((chapter) => <option key={chapter._id} value={chapter._id}>Ch {chapter.number}: {chapter.name}</option>)}</select>
            <select value={type} onChange={(event) => setType(event.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none"><option value="">All types</option>{types.map((item) => <option key={item} value={item}>{typeLabel(item)}</option>)}</select>
            <select value={boardQuestion} onChange={(event) => setBoardQuestion(event.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none"><option value="">Board: all</option><option value="yes">Board questions</option><option value="no">Non-board questions</option></select>
            <select value={attempted} onChange={(event) => setAttempted(event.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none"><option value="">Attempted: all</option><option value="attempted">Attempted only</option><option value="unattempted">Never attempted</option></select>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,160px)_minmax(0,160px)_auto] sm:items-start">
            <input type="number" min="0" max="100" step="1" value={percentageFrom} onChange={(event) => setPercentageFrom(event.target.value)} placeholder="From %" aria-label="Minimum correct percentage" className={`h-11 w-full min-w-0 rounded-xl border bg-white px-3 text-sm font-semibold text-slate-700 outline-none ${percentageError && percentageFrom !== '' ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200 focus:border-cyan-400'}`} />
            <input type="number" min="0" max="100" step="1" value={percentageTo} onChange={(event) => setPercentageTo(event.target.value)} placeholder="To %" aria-label="Maximum correct percentage" className={`h-11 w-full min-w-0 rounded-xl border bg-white px-3 text-sm font-semibold text-slate-700 outline-none ${percentageError && percentageTo !== '' ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200 focus:border-cyan-400'}`} />
            <button type="button" onClick={clearFilters} className="h-11 w-full rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-slate-600 hover:bg-slate-100 sm:w-fit">Clear filters</button>
          </div>
          {percentageError && <p className="mt-2 text-xs font-bold text-rose-600">{percentageError}</p>}
        </div>

        {error && <p className="mt-5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">{error}</p>}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          <div className="hidden grid-cols-[minmax(0,1fr)_150px_110px_110px_110px_120px] gap-3 bg-slate-950 px-4 py-3 text-[10px] font-black uppercase tracking-wider text-white lg:grid"><span>Question</span><span>Type</span><span>Attempted</span><span>Correct</span><span>Wrong</span><span>Correct %</span></div>
          {loading ? <div className="p-8 text-center text-sm font-semibold text-slate-500 sm:p-10">Loading question analysis...</div> : rows.length ? <div className="divide-y divide-slate-100">{rows.map((row) => <article key={`${row.kind}-${row._id}`} className="grid min-w-0 gap-3 px-3 py-4 sm:px-4 lg:grid-cols-[minmax(0,1fr)_150px_110px_110px_110px_120px] lg:items-center"><div className="min-w-0"><p className="break-words text-sm font-bold leading-6 text-slate-800">{row.question}</p><p className="mt-1 break-words text-xs font-semibold text-slate-400">{row.chapterName ? `Ch ${row.chapterNumber}: ${row.chapterName}` : 'No chapter'}{row.topicName ? ` · ${row.topicName}` : ''}{row.isBoardQuestion ? ' · Board question' : ''}</p></div><span className="text-xs font-black text-violet-700">{typeLabel(row.type)}</span><div className="flex flex-nowrap items-center gap-5 whitespace-nowrap lg:contents"><div className="flex items-center gap-2 text-sm font-black text-slate-700"><Users className="h-4 w-4 shrink-0 text-slate-400" /> {row.attempted}</div><div className="flex items-center gap-2 text-sm font-black text-emerald-600"><CheckCircle2 className="h-4 w-4 shrink-0" /> {row.correct}</div><div className="flex items-center gap-2 text-sm font-black text-rose-600"><XCircle className="h-4 w-4 shrink-0" /> {row.wrong}</div></div><div className="min-w-0"><div className="flex items-center justify-between text-sm font-black text-slate-700"><span>{row.percentage}%</span><BarChart3 className="h-4 w-4 shrink-0 text-cyan-500" /></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-cyan-500" style={{ width: `${row.percentage}%` }} /></div></div></article>)}</div> : <div className="p-8 text-center text-sm font-semibold text-slate-500 sm:p-10">No questions match these filters.</div>}
        </div>
      </div>
    </section>
  )
}

export default AdminQuestionAnalysisPage
