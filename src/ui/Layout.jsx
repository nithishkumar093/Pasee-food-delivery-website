import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../state/auth.jsx'
import { useCart } from '../state/cart.jsx'
import { formatINR } from '../lib/money.js'

function CartBadge() {
  const cart = useCart()
  if (cart.count <= 0) return null
  return (
    <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-emerald-600 px-1 text-[11px] font-semibold text-white">
      {cart.count}
    </span>
  )
}

export function Layout() {
  const cart = useCart()
  const auth = useAuth()
  const location = useLocation()

  return (
    <div className="min-h-full bg-zinc-50">
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-600 text-white font-black">
                P
              </span>
              <div className="leading-tight">
                <div className="text-sm font-extrabold tracking-tight">Pasee</div>
                <div className="text-[11px] text-zinc-500">Food delivery</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {auth.user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <div className="rounded-xl bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-800">
                  Hi, {auth.user.name}
                </div>
                <button
                  onClick={auth.logout}
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  to="/login"
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700"
                >
                  Sign up
                </Link>
              </div>
            )}
            <Link
              to="/cart"
              state={{ from: location.pathname }}
              className="relative inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold shadow-sm hover:bg-zinc-50"
              aria-label="Open cart"
            >
              <span className="text-zinc-700">Cart</span>
              <span className="rounded-lg bg-zinc-100 px-2 py-0.5 text-xs font-bold text-zinc-700">
                {cart.count}
              </span>
              <CartBadge />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 pb-24 sm:pb-6">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-600 text-white font-black">
                P
              </span>
              <div>
                <div className="text-sm font-extrabold tracking-tight text-zinc-900">Pasee</div>
                <div className="text-xs text-zinc-500">Modern food delivery UI</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-zinc-600">
              Browse restaurants, add items to cart, and checkout with QR payment.
            </p>
          </div>

          <div className="text-sm">
            <div className="font-extrabold text-zinc-900">Explore</div>
            <div className="mt-3 grid gap-2 text-zinc-600">
              <Link to="/" className="hover:text-zinc-900">
                Home
              </Link>
              <Link to="/cart" className="hover:text-zinc-900">
                Cart
              </Link>
              <Link to="/checkout" className="hover:text-zinc-900">
                Checkout
              </Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-extrabold text-zinc-900">Account</div>
            <div className="mt-3 grid gap-2 text-zinc-600">
              {auth.user ? (
                <>
                  <div className="text-zinc-700">
                    Signed in as <span className="font-semibold">{auth.user.email}</span>
                  </div>
                  <button
                    onClick={auth.logout}
                    className="w-fit rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="hover:text-zinc-900">
                    Login
                  </Link>
                  <Link to="/signup" className="hover:text-zinc-900">
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-200">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <div>© 2026 Pasee. All rights reserved.</div>
            <div>Demo frontend only.</div>
          </div>
        </div>
      </footer>

      {cart.count > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/90 p-3 backdrop-blur sm:hidden">
          <Link
            to="/cart"
            state={{ from: location.pathname }}
            className="flex items-center justify-between rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white shadow-sm"
          >
            <span>View cart</span>
            <span className="text-emerald-50">
              {cart.count} items · {formatINR(cart.subtotal)}
            </span>
          </Link>
        </div>
      ) : null}
    </div>
  )
}

