import { Link } from 'react-router-dom'
import { analyses } from '../data/demo.js'
import { DemoBadge, StatusBadge } from '../components/ui.jsx'

export default function History() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-5 flex items-center justify-between"><div><h1 className="text-2xl font-bold">Analysis history</h1><p className="text-slate-400">Past analyses of uploaded media.</p></div><DemoBadge /></div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[#223063] text-slate-400"><tr>{['Filename', 'Date', 'Analysis type', 'Status', ''].map(h => <th key={h} className="p-4 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {analyses.map(a => (
              <tr key={a.id} className="border-b border-[#223063] last:border-0 hover:bg-white/5">
                <td className="p-4 font-medium">{a.file}</td><td className="p-4 text-slate-400">{a.date}</td><td className="p-4">{a.type}</td>
                <td className="p-4"><StatusBadge status={a.status} /></td>
                <td className="p-4 text-right"><Link to={`/result/${a.id}`} className="btn btn-ghost !py-1.5">View result</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
