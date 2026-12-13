import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Eye, EyeOff } from 'lucide-react'
import { level } from '../data/demo.js'

export const Logo = ({ to = '/' }) => (
  <Link to={to} className="flex items-center gap-2 font-display text-xl font-bold">
    <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500"><ShieldCheck size={20} /></span>
    VoxGuard
  </Link>
)
export const DemoBadge = ({ children = 'DEMO DATA' }) => (
  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-xs font-semibold text-amber-300">{children}</span>
)
const tone = { Suspicious: 'bg-red-500/15 text-red-300', Clear: 'bg-emerald-500/15 text-emerald-300', Review: 'bg-amber-500/15 text-amber-300' }
export const StatusBadge = ({ status }) => <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone[status]}`}>{status}</span>

export function Field({ label, error, type = 'text', ...p }) {
  const [show, setShow] = useState(false)
  const pw = type === 'password'
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-slate-300">{label}</span>
      <div className="relative">
        <input className="input" type={pw && show ? 'text' : type} {...p} />
        {pw && (
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <span className="mt-1 block text-sm text-red-400">{error}</span>}
    </label>
  )
}
export function ScoreBar({ label, score }) {
  if (score === null) return (
    <div><div className="mb-1 flex justify-between text-sm"><span>{label}</span><span className="text-slate-500">Not analysed</span></div><div className="h-2.5 rounded-full bg-slate-800" /></div>)
  const c = { high: 'bg-red-500', mid: 'bg-amber-400', low: 'bg-emerald-500' }[level(score)]
  return (
    <div><div className="mb-1 flex justify-between text-sm"><span>{label}</span><span className="font-semibold">{score}%</span></div>
      <div className="h-2.5 rounded-full bg-slate-800"><div className={`h-2.5 rounded-full ${c}`} style={{ width: `${score}%` }} /></div></div>)
}
export const AuthShell = ({ title, sub, children }) => (
  <div className="grid min-h-screen place-items-center px-4 py-10">
    <div className="w-full max-w-md">
      <div className="mb-6 flex justify-center"><Logo /></div>
      <div className="card p-7">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mb-5 mt-1 text-sm text-slate-400">{sub}</p>
        {children}
        <p className="mt-5 rounded-lg bg-amber-400/10 p-2.5 text-xs text-amber-300">Prototype authentication: accounts are stored in this browser only. Real MongoDB-backed auth comes next.</p>
      </div>
    </div>
  </div>
)
