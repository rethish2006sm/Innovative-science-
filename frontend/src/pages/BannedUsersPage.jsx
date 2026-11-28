import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Ban, Search, ShieldCheck } from 'lucide-react'
import { apiRequest } from '../api'
import { getStoredAuth } from '../authStorage'

const BannedUsersPage = () => {
  const isAdmin = Boolean(getStoredAuth()?.user?.isAdmin)
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [loading, setLoading] = useState(false)
  const [actionId, setActionId] = useState('')
  const [error, setError] = useState('')
  const [modalUser, setModalUser] = useState(null)
  const [banType, setBanType] = useState('temporary')
  const [durationDays, setDurationDays] = useState('7')
  const [reason, setReason] = useState('')

  const loadUsers = async () => {
    if (!isAdmin) return
    setLoading(true)
    try {
      const params = new URLSearchParams({ search, status })
      const data = await apiRequest(`/api/admin/banned-users?${params.toString()}`, { cache: 'no-store' })
      setUsers(data.users || [])
    } catch (loadError) {
      setError(loadError.message || 'Could not load users.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(loadUsers, 180)
    return () => window.clearTimeout(timer)
  }, [search, status, isAdmin])

  const updateBan = async (user, action, values = {}) => {
    try {
      setActionId(user.id)
      await apiRequest(`/api/admin/users/${user.id}/ban`, { method: 'PATCH', body: JSON.stringify({ action, ...values }) })
      setModalUser(null)
      await loadUsers()
    } catch (actionError) {
      setError(actionError.message || 'Could not update ban status.')
    } finally {
      setActionId('')
    }
  }

  if (!isAdmin) return <div className="grid min-h-screen place-items-center text-sm font-bold text-slate-500">Admin access required.</div>

  return <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-8"><div className="mx-auto max-w-6xl"><Link to="/admin" className="text-sm font-black text-cyan-700">← Back to admin</Link><section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-black uppercase tracking-[.25em] text-red-600">Admin only</p><h1 className="mt-2 font-serif text-4xl">Banned users</h1><p className="mt-2 text-sm text-slate-500">Restrict or restore student access.</p></div><Ban className="h-10 w-10 text-red-500" /></div><div className="mt-7 grid gap-3 md:grid-cols-[1fr_220px]"><label className="relative"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, mobile, or city" className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 outline-none focus:border-red-400" /></label><select value={status} onChange={(event) => setStatus(event.target.value)} className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 font-bold"><option value="all">All students</option><option value="banned">Banned only</option><option value="active">Active only</option></select></div>{error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p>}<div className="mt-6 grid gap-3">{loading ? <p className="py-10 text-center text-sm font-bold text-slate-500">Loading users...</p> : users.length ? users.map((user) => { const banned = Boolean(user.banType); return <article key={user.id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center"><div className="min-w-0 flex-1"><h2 className="font-black">{user.name || 'Unnamed student'}</h2><p className="text-sm text-slate-500">{user.email} · {user.phoneNumber || 'No mobile'} · {user.city || 'No city'}</p>{banned && <p className="mt-1 text-xs font-bold text-red-600">{user.banType === 'permanent' ? 'Permanent ban' : `Temporary ban until ${new Date(user.banExpiresAt).toLocaleDateString('en-IN')}`} · {user.banReason}</p>}</div>{banned ? <button type="button" onClick={() => updateBan(user, 'unban')} disabled={actionId === user.id} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-black text-white disabled:opacity-50"><ShieldCheck className="h-4 w-4" /> Unban</button> : <button type="button" onClick={() => { setModalUser(user); setReason(''); setBanType('temporary') }} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-xs font-black text-white"><Ban className="h-4 w-4" /> Ban user</button>}</article> }) : <p className="py-10 text-center text-sm font-bold text-slate-500">No users found.</p>}</div></section></div>{modalUser && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 px-4"><form onSubmit={(event) => { event.preventDefault(); updateBan(modalUser, 'ban', { banType, durationDays, reason }) }} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"><h2 className="text-2xl font-black">Ban {modalUser.name}</h2><label className="mt-5 grid gap-2 text-sm font-bold">Ban type<select value={banType} onChange={(event) => setBanType(event.target.value)} className="h-11 rounded-xl border px-3"><option value="temporary">Temporary</option><option value="permanent">Permanent</option></select></label>{banType === 'temporary' && <label className="mt-3 grid gap-2 text-sm font-bold">Duration in days<input type="number" min="1" max="3650" value={durationDays} onChange={(event) => setDurationDays(event.target.value)} className="h-11 rounded-xl border px-3" /></label>}<label className="mt-3 grid gap-2 text-sm font-bold">Reason<textarea value={reason} onChange={(event) => setReason(event.target.value)} maxLength={500} className="min-h-24 rounded-xl border p-3" placeholder="Optional reason" /></label><div className="mt-5 flex gap-2"><button type="button" onClick={() => setModalUser(null)} className="h-11 flex-1 rounded-xl border font-bold">Cancel</button><button type="submit" disabled={Boolean(actionId)} className="h-11 flex-1 rounded-xl bg-red-600 font-black text-white disabled:opacity-50">Confirm ban</button></div></form></div>}</main>
}

export default BannedUsersPage
