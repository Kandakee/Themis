/**
 * AuthContext.jsx — Lightweight account state for the frontend.
 *
 * Sessions use a JWT returned by /api/auth/login|register and stored in
 * localStorage. The token is sent as a Bearer header on requests that
 * need it (report submission, my reports, moderation).
 */
import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''
const TOKEN_KEY = 'themis:token'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  const token = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null

  // On mount: if a token exists, verify it and load the user
  useEffect(() => {
    let cancelled = false
    if (!token) { setLoading(false); return }

    fetch(`${API_URL}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => { if (!r.ok) throw new Error('invalid'); return r.json() })
      .then(data => { if (!cancelled) { setUser(data.user); setLoading(false) } })
      .catch(() => {
        if (cancelled) return
        localStorage.removeItem(TOKEN_KEY)
        setUser(null)
        setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  const applySession = useCallback((data) => {
    localStorage.setItem(TOKEN_KEY, data.token)
    setUser(data.user)
  }, [])

  const register = useCallback(async (email, password) => {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.message || 'Registration failed')
    applySession(data)
    return data.user
  }, [applySession])

  const login = useCallback(async (email, password) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.message || 'Login failed')
    applySession(data)
    return data.user
  }, [applySession])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }, [])

  const authFetch = useCallback((path, options = {}) => {
    const t = localStorage.getItem(TOKEN_KEY)
    return fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        ...(t ? { Authorization: `Bearer ${t}` } : {}),
      },
    })
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, authFetch }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
