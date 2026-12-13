import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, UploadCloud, History, LogOut, Menu, X } from 'lucide-react'
import { Logo } from './ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/upload', label: 'Upload media', icon: UploadCloud },
  { to: '/history', label: 'History', icon: History },
]
export default function AppLayout({ children }) {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const nav = useNavigate()
  return (
    <div className="min-h-screen lg:flex">
      <div className="flex items-center justify-between border-b border-[#223063] p-4 lg:hidden">
        <Logo to="/dashboard" />
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      <aside className={`${open ? 'block' : 'hidden'} w-full shrink-0 border-r border-[#223063] bg-[#0d1633] p-5 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64`}>
        <div className="mb-8 hidden lg:block"><Logo to="/dashboard" /></div>
        <nav className="space-y-1">
          {links.map(({ to, label, icon: I }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-violet-500/20 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
              <I size={18} />{label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 border-t border-[#223063] pt-4 text-sm lg:absolute lg:bottom-5 lg:w-54">
          <p className="font-semibold">{user.name}</p><p className="mb-3 truncate text-slate-400">{user.email}</p>
          <button className="btn btn-ghost w-full" onClick={() => { logout(); nav('/') }}><LogOut size={16} />Log out</button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 sm:p-8">{children}</main>
    </div>
  )
}
