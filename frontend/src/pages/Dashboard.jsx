import { Link } from 'react-router-dom'
import { Activity, AlertTriangle, UploadCloud, ShieldCheck } from 'lucide-react'
import { analyses } from '../data/demo.js'
import { DemoBadge, StatusBadge } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  const sus = analyses.filter(a => a.status === 'Suspicious').length
  const stats = [
    { l: 'Total analyses', v: analyses.length, i: Activity, c: 'text-blue-400' },
    { l: 'Suspicious files', v: sus, i: AlertTriangle, c: 'text-red-400' },
    { l: 'Clear files', v: analyses.filter(a => a.status === 'Clear').length, i: ShieldCheck, c: 'text-emerald-400' },
  ]
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Hello, {user.name.split(' ')[0]}</h1><p className="text-slate-400">Here is your analysis overview.</p></div>
        <Link to="/upload" className="btn btn-primary"><UploadCloud size={18} />Upload media</Link>
      </div>
      <div className="mb-2 flex justify-end"><DemoBadge /></div>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ l, v, i: I, c }) => (
          <div key={l} className="card flex items-center justify-between p-5"><div><p className="text-sm text-slate-400">{l}</p><p className="font-display text-3xl font-bold">{v}</p></div><I className={c} size={28} /></div>
        ))}
      </div>
      <div className="card mt-6 p-5">
        <h2 className="mb-3 text-lg font-semibold">Recent activity</h2>
        <ul className="divide-y divide-[#223063]">
          {analyses.slice(0, 4).map(a => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <div><p className="font-medium">{a.file}</p><p className="text-xs text-slate-500">{a.date} · {a.type}</p></div>
              <div className="flex items-center gap-3"><StatusBadge status={a.status} /><Link className="text-sm text-violet-300 hover:underline" to={`/result/${a.id}`}>View</Link></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
