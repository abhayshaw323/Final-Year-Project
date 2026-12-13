import { Link, useParams, useLocation } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { analyses, combined, level } from '../data/demo.js'
import { DemoBadge, ScoreBar, StatusBadge } from '../components/ui.jsx'

export default function Result() {
  const { id } = useParams()
  const { state } = useLocation()
  const a = analyses.find(x => x.id === id)
  if (!a) return <p>Result not found. <Link className="text-violet-300" to="/history">Back to history</Link></p>
  const score = combined(a)
  const col = { high: 'text-red-400', mid: 'text-amber-300', low: 'text-emerald-400' }[level(score)]
  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/history" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} />History</Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold">{state?.name ?? a.file}</h1><p className="text-sm text-slate-400">{a.date} · {a.type}</p></div>
        <div className="flex items-center gap-2"><DemoBadge>DEMO RESULT – NOT REAL DETECTION</DemoBadge><StatusBadge status={a.status} /></div>
      </div>
      {state?.name && <p className="mb-4 rounded-lg bg-amber-400/10 p-3 text-sm text-amber-300">You uploaded “{state.name}”. These numbers are sample data and are not derived from your file.</p>}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-5 md:col-span-1">
          <p className="text-sm text-slate-400">Combined risk score</p>
          <p className={`font-display text-6xl font-bold ${col}`}>{score}%</p>
          <p className="mt-3 text-sm text-slate-400">Triggered modality</p><p className="font-semibold">{a.trigger}</p>
        </div>
        <div className="card space-y-5 p-5 md:col-span-2">
          <ScoreBar label="Video risk score" score={a.video} />
          <ScoreBar label="Audio risk score" score={a.audio} />
          <p className="text-xs text-slate-500">Combined = 70% highest score + 30% average (demo formula).</p>
        </div>
      </div>
      <div className="card mt-4 p-5">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold"><Sparkles size={18} className="text-violet-400" />AI explanation <DemoBadge>SAMPLE TEXT</DemoBadge></h2>
        <ul className="list-disc space-y-2 pl-5 text-slate-300">{a.notes.map(n => <li key={n}>{n}</li>)}</ul>
      </div>
    </div>
  )
}
