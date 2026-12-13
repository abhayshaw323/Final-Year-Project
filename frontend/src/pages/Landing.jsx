import { Link } from 'react-router-dom'
import { AudioLines, ScanFace, Layers, FileSearch, Upload, Cpu, FileText } from 'lucide-react'
import { Logo, DemoBadge } from '../components/ui.jsx'

const features = [
  { icon: AudioLines, t: 'Synthetic voice detection', d: 'Flags cloned or generated speech used in vishing and impersonation scams.' },
  { icon: ScanFace, t: 'Deepfake video checks', d: 'Looks for face-swap and lip-sync artefacts in uploaded video.' },
  { icon: Layers, t: 'Combined risk score', d: 'Merges audio and video signals into one score and shows which one triggered.' },
  { icon: FileSearch, t: 'Readable explanations', d: 'Every result comes with plain-language reasons an analyst can review.' },
]
const steps = [
  { icon: Upload, t: 'Upload', d: 'Add a suspicious audio or video file.' },
  { icon: Cpu, t: 'Analyse', d: 'Audio and video models score the media separately.' },
  { icon: FileText, t: 'Review', d: 'Read the scores, the triggering modality and the explanation.' },
]
export default function Landing() {
  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Logo />
        <div className="flex gap-2"><Link to="/login" className="btn btn-ghost">Log in</Link><Link to="/register" className="btn btn-primary">Register</Link></div>
      </header>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Know whether the voice or face on the call is real.</h1>
          <p className="mt-5 max-w-lg text-slate-300">VoxGuard helps fraud teams check audio and video for deepfake and synthetic-speech signs before money moves or trust is given.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/register" className="btn btn-primary">Create account</Link>
            <Link to="/login" className="btn btn-ghost">Log in</Link>
          </div>
          <p className="mt-4 text-xs text-slate-500">Final-year project prototype. Results shown in this build are sample data.</p>
        </div>
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between"><span className="text-sm text-slate-400">ceo_voicemail.mp4</span><DemoBadge /></div>
          <div className="wave mb-5 flex h-14 items-center justify-center">{[0,.15,.3,.1,.4,.2,.35,.05,.25,.45,.12,.3].map((d,i)=><span key={i} style={{animationDelay:`${d}s`}}/>)}</div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span>Audio risk</span><span className="font-semibold text-red-400">91%</span></div>
            <div className="flex justify-between"><span>Video risk</span><span className="font-semibold text-red-400">82%</span></div>
            <div className="flex justify-between border-t border-[#223063] pt-3"><span>Combined</span><span className="font-bold text-red-400">Suspicious</span></div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="mb-8 text-3xl font-bold">What it does</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: I, t, d }) => (
            <div key={t} className="card p-5"><I className="mb-3 text-violet-400" /><h3 className="mb-1 font-semibold">{t}</h3><p className="text-sm text-slate-400">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="mb-8 text-3xl font-bold">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: I, t, d }, i) => (
            <div key={t} className="card flex gap-4 p-5"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-violet-500/20 font-display font-bold text-violet-300">{i + 1}</span>
              <div><h3 className="flex items-center gap-2 font-semibold"><I size={16} />{t}</h3><p className="mt-1 text-sm text-slate-400">{d}</p></div></div>
          ))}
        </div>
      </section>
      <footer className="mt-10 border-t border-[#223063] py-6 text-center text-sm text-slate-500">VoxGuard – Deepfake & Synthetic Audio Detector for Digital Fraud · Prototype</footer>
    </div>
  )
}
