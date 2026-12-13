import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { AuthShell, Field } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState({})
  const { login } = useAuth()
  const nav = useNavigate()
  const { state } = useLocation()
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = e => {
    e.preventDefault()
    const x = {}
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address.'
    if (!f.password) x.password = 'Enter your password.'
    if (!Object.keys(x).length) { const r = login(f); if (r) x.form = r }
    setErr(x)
    if (!Object.keys(x).length) nav('/dashboard')
  }
  return (
    <AuthShell title="Welcome back" sub="Log in to your VoxGuard workspace.">
      {state?.registered && <p className="mb-4 rounded-lg bg-emerald-500/10 p-2.5 text-sm text-emerald-300">Account created. Log in to continue.</p>}
      {err.form && <p className="mb-4 rounded-lg bg-red-500/10 p-2.5 text-sm text-red-300">{err.form}</p>}
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email} />
        <Field label="Password" type="password" value={f.password} onChange={set('password')} error={err.password} />
        <button className="btn btn-primary w-full">Log in</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-400">New here? <Link className="text-violet-300 hover:underline" to="/register">Create an account</Link></p>
    </AuthShell>
  )
}
