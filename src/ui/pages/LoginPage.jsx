import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../state/auth.jsx'

export function LoginPage() {
  const auth = useAuth()
  const nav = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.redirectTo || '/'

  const [email, setEmail] = useState('')

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-black tracking-tight text-zinc-900">Login</h1>
        <p className="mt-1 text-sm text-zinc-600">Sign in to checkout and view your bill.</p>

        <div className="mt-5 space-y-3">
          <div>
            <label className="text-sm font-semibold text-zinc-800" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 outline-none focus:ring-2 focus:ring-emerald-600/30"
            />
          </div>

          <button
            onClick={() => {
              if (!email.trim()) return
              auth.login({ email: email.trim() })
              nav(redirectTo, { replace: true })
            }}
            className="mt-2 w-full rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700"
          >
            Sign in
          </button>

          <div className="text-center text-sm text-zinc-600">
            New here?{' '}
            <Link to="/signup" state={{ redirectTo }} className="font-semibold text-emerald-700 hover:text-emerald-800">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

