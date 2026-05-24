import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { loginUser, registerUser } from '../api/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [token,   setToken]   = useState(() => localStorage.getItem('rf_token') || null)
  const [loading, setLoading] = useState(true)

  // Hydrate user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('rf_user')
    if (stored && token) {
      try { setUser(JSON.parse(stored)) } catch {}
    }
    setLoading(false)
  }, [token])

  const login = useCallback(async (email, password) => {
    const data = await loginUser(email, password)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('rf_token', data.token)
    localStorage.setItem('rf_user',  JSON.stringify(data.user))
    return data.user
  }, [])

  const register = useCallback(async (payload) => {
    const data = await registerUser(payload)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('rf_token', data.token)
    localStorage.setItem('rf_user',  JSON.stringify(data.user))
    return data.user
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('rf_token')
    localStorage.removeItem('rf_user')
  }, [])

  const value = { user, token, loading, login, register, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext must be used inside AuthProvider')
  return ctx
}