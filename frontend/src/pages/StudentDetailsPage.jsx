import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Loader2, Search, Users } from 'lucide-react'
import { apiRequest } from '../api'
import { getStoredAuth } from '../authStorage'

const bloodGroups = ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const formatDate = (value) => {
  if (!value) return 'Not provided'
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

const StudentDetailsPage = () => {
  const isAdmin = Boolean(getStoredAuth()?.user?.isAdmin)
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [city, setCity] = useState('')
  const [birthday, setBirthday] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAdmin) return undefined
    const timer = window.setTimeout(async () => {
      try {
        setLoading(true)
        setError('')
        const params = new URLSearchParams({ search, bloodGroup, city, birthday })
        const data = await apiRequest(`/api/admin/student-details?${params.toString()}`, { cache: 'no-store' })
        setStudents(data.students || [])
      } catch (loadError) {
        setError(loadError.message || 'Could not load student details.')
      } finally {
        setLoading(false)
      }
    }, 180)
    return () => window.clearTimeout(timer)
  }, [isAdmin, search, bloodGroup, city, birthday])

  const cities = useMemo(() => [...new Set(students.map((student) => student.city).filter(Boolean))].sort(), [students])

  if (!isAdmin) {
    return <div className="grid min-h-screen place-items-center text-sm font-bold text-slate-500">Admin access required.</div>
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link to="/admin" className="inline-flex items-center gap-2 text-sm font-black text-cyan-700 hover:text-cyan-900"><ArrowLeft className="h-4 w-4" /> Back to admin</Link>
        <div className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-cyan-600">Admin only</p>
              <h1 className="mt-2 font-serif text-4xl text-slate-950">Student details</h1>
              <p className="mt-2 text-sm text-slate-500">Search and filter complete student profile information.</p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-cyan-50 px-4 py-3 text-sm font-black text-cyan-800"><Users className="h-4 w-4" /> {students.length} students</div>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <label className="relative lg:col-span-2"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, mobile, or city" className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 outline-none focus:border-cyan-400 focus:bg-white" /></label>
            <select value={bloodGroup} onChange={(event) => setBloodGroup(event.target.value)} className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 font-bold outline-none focus:border-cyan-400"><option value="">All blood groups</option>{bloodGroups.slice(1).map((group) => <option key={group}>{group}</option>)}</select>
            <select value={birthday} onChange={(event) => setBirthday(event.target.value)} className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 font-bold outline-none focus:border-cyan-400"><option value="">All birthdays</option><option value="upcoming">Upcoming birthdays · 30 days</option><option value="belated">Belated birthdays · 30 days</option></select>
            <select value={city} onChange={(event) => setCity(event.target.value)} className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 font-bold outline-none focus:border-cyan-400"><option value="">All cities</option>{cities.map((item) => <option key={item}>{item}</option>)}</select>
          </div>

          {error && <p className="mt-5 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">{error}</p>}
          {loading ? <div className="grid place-items-center py-16 text-slate-500"><Loader2 className="h-7 w-7 animate-spin" /></div> : students.length ? <div className="mt-6 grid gap-3">{students.map((student) => <article key={student.id} className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 lg:grid-cols-[1.2fr_1fr_1fr_1fr]"><div><h2 className="text-lg font-black">{student.name || 'Unnamed student'}</h2><p className="mt-1 text-sm text-slate-500">{student.email || 'No email'}</p><p className="text-sm text-slate-500">{student.phoneNumber || 'No mobile number'}</p></div><div className="text-sm"><p className="font-black text-slate-700">Location</p><p className="mt-1 text-slate-500">{[student.area, student.city, student.state].filter(Boolean).join(', ') || 'Not provided'}</p><p className="mt-1 text-slate-500">{student.schoolName || 'School not provided'}</p></div><div className="text-sm"><p className="font-black text-slate-700">Personal details</p><p className="mt-1 text-slate-500">Blood group: {student.bloodGroup || 'Not provided'}</p><p className="text-slate-500">Gender: {student.gender || 'Not provided'}</p></div><div className="text-sm"><p className="flex items-center gap-1 font-black text-slate-700"><CalendarDays className="h-4 w-4 text-cyan-600" /> Birthday</p><p className="mt-1 text-slate-500">{formatDate(student.dateOfBirth)}</p><p className="mt-1 text-xs font-bold text-slate-400">GameID: {student.gameId || 'Not assigned'}</p></div></article>)}</div> : <div className="mt-6 rounded-3xl bg-slate-50 p-10 text-center text-sm font-bold text-slate-500">No students match these filters.</div>}
        </div>
      </div>
    </main>
  )
}

export default StudentDetailsPage
