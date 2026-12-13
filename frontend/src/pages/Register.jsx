import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell, Field } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' })
  const [err, setErr] = useState({})
  const { register } = useAuth()
  const nav = useNavigate()
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = e => {
    e.preventDefault()
    const x = {}
    if (f.name.trim().length < 2) x.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address.'
    if (f.password.length < 8) x.password = 'Use at least 8 characters.'
    if (f.confirm !== f.password) x.confirm = 'Passwords do not match.'
    if (!Object.keys(x).length) { const r = register(f); if (r) x.email = r }
    setErr(x)
    if (!Object.keys(x).length) nav('/login', { state: { registered: true } })
  }
  return (
    <AuthShell title="Create your account" sub="Start checking media for deepfake signs.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Full name" value={f.name} onChange={set('name')} error={err.name} />
        <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email} />
        <Field label="Password" type="password" value={f.password} onChange={set('password')} error={err.password} />
        <Field label="Confirm password" type="password" value={f.confirm} onChange={set('confirm')} error={err.confirm} />
        <button className="btn btn-primary w-full">Create account</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-400">Already registered? <Link className="text-violet-300 hover:underline" to="/login">Log in</Link></p>
    </AuthShell>
  )
}
