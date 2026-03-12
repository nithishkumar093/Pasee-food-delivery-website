import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'pasee_user_v1'

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

function loadUser() {
  const raw = localStorage.getItem(STORAGE_KEY)
  const parsed = raw ? safeParse(raw) : null
  if (!parsed || typeof parsed !== 'object') return null
  if (typeof parsed.name !== 'string' || typeof parsed.email !== 'string') return null
  return { name: parsed.name, email: parsed.email }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadUser())

  useEffect(() => {
    if (!user) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  }, [user])

  const api = useMemo(() => {
    return {
      user,
      login({ email }) {
        const name = (email || '').split('@')[0] || 'User'
        setUser({ name, email })
      },
      signup({ name, email }) {
        setUser({ name: name || 'User', email })
      },
      logout() {
        setUser(null)
      },
    }
  }, [user])

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}

