import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, FileAudio, FileVideo, X } from 'lucide-react'

const MAX = 100 * 1024 * 1024
const OK = { audio: ['audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/ogg'], video: ['video/mp4', 'video/webm', 'video/quicktime'] }
const fmt = b => (b / 1048576).toFixed(2) + ' MB'

export default function Upload() {
  const [file, setFile] = useState(null)
  const [url, setUrl] = useState('')
  const [err, setErr] = useState('')
  const [drag, setDrag] = useState(false)
  const input = useRef()
  const nav = useNavigate()

  const pick = f => {
    if (!f) return
    const kind = OK.audio.includes(f.type) ? 'audio' : OK.video.includes(f.type) ? 'video' : null
    if (!kind) return setErr('Unsupported file. Use MP3, WAV, M4A, OGG, MP4, WEBM or MOV.')
    if (f.size > MAX) return setErr('File is larger than 100 MB.')
    setErr(''); if (url) URL.revokeObjectURL(url)
    setFile({ f, kind }); setUrl(URL.createObjectURL(f))
  }
  const clear = () => { setFile(null); setUrl(''); input.current.value = '' }
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Upload media</h1>
      <p className="mb-6 text-slate-400">Add an audio or video file (max 100 MB).</p>
      <div onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]) }}
        className={`card grid place-items-center border-2 border-dashed p-10 text-center transition ${drag ? 'border-violet-400 bg-violet-500/10' : 'border-[#2f3f80]'}`}>
        <UploadCloud size={36} className="mb-3 text-violet-400" />
        <p className="font-medium">Drag and drop a file here</p>
        <p className="mb-4 text-sm text-slate-400">MP3, WAV, M4A, OGG, MP4, WEBM, MOV</p>
        <button className="btn btn-ghost" onClick={() => input.current.click()}>Browse files</button>
        <input ref={input} type="file" hidden accept="audio/*,video/*" onChange={e => pick(e.target.files[0])} />
      </div>
      {err && <p role="alert" className="mt-3 rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{err}</p>}
      {file && (
        <div className="card mt-5 p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">{file.kind === 'audio' ? <FileAudio className="text-blue-400" /> : <FileVideo className="text-violet-400" />}
              <div className="min-w-0"><p className="truncate font-medium">{file.f.name}</p><p className="text-xs text-slate-500">{file.kind} · {fmt(file.f.size)}</p></div></div>
            <button onClick={clear} aria-label="Remove file" className="text-slate-400 hover:text-white"><X /></button>
          </div>
          {file.kind === 'audio' ? <audio controls src={url} className="w-full" /> : <video controls src={url} className="max-h-72 w-full rounded-lg bg-black" />}
          <button className="btn btn-primary mt-4 w-full" onClick={() => nav('/result/demo-001', { state: { name: file.f.name, kind: file.kind } })}>Analyse file</button>
          <p className="mt-2 text-center text-xs text-amber-300">Prototype: the file is not analysed. The next page shows DEMO sample results.</p>
        </div>
      )}
    </div>
  )
}
