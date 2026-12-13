// PROTOTYPE / DEMO AUTH: users are kept in browser localStorage (plain text).
// Replace with Express + MongoDB + bcrypt + JWT in the next module.
import { createContext, useContext, useState } from 'react'
const Ctx = createContext(null)
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('vg_session', null))
  const register = ({ name, email, password }) => {
    const users = read('vg_users', [])
    if (users.some(u => u.email === email.toLowerCase())) return 'An account with this email already exists.'
    users.push({ name, email: email.toLowerCase(), password })
    localStorage.setItem('vg_users', JSON.stringify(users))
    return null
  }
  const login = ({ email, password }) => {
    const u = read('vg_users', []).find(x => x.email === email.toLowerCase() && x.password === password)
    if (!u) return 'Incorrect email or password.'
    const s = { name: u.name, email: u.email }
    localStorage.setItem('vg_session', JSON.stringify(s)); setUser(s); return null
  }
  const logout = () => { localStorage.removeItem('vg_session'); setUser(null) }
  return <Ctx.Provider value={{ user, register, login, logout }}>{children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx)
