import { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { QRCodeCanvas } from 'qrcode.react'
import { useAuth } from '../../state/auth.jsx'
import { useCart } from '../../state/cart.jsx'
import { formatINR } from '../../lib/money.js'
import { buildPaymentQrValue, createOrderFromCart } from '../../lib/order.js'

export function CheckoutPage() {
  const cart = useCart()
  const auth = useAuth()
  const nav = useNavigate()

  useEffect(() => {
    if (cart.items.length === 0) nav('/', { replace: true })
  }, [cart.items.length, nav])

  useEffect(() => {
    if (!auth.user) {
      nav('/login', { replace: true, state: { redirectTo: '/checkout' } })
    }
  }, [auth.user, cart, nav])

  const order = useMemo(() => {
    if (!auth.user) return null
    if (cart.items.length === 0) return null
    return createOrderFromCart(cart, auth.user)
  }, [auth.user, cart])

  const qrValue = useMemo(() => {
    if (!order) return ''
    return buildPaymentQrValue(order)
  }, [order])

  if (!auth.user) return null
  if (!order) return null

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_380px]">
      <section className="space-y-4">
        <div>
          <Link to="/cart" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
            ← Back to cart
          </Link>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-zinc-900">Checkout</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Scan to pay, then show the bill from this page.
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-extrabold text-zinc-900">Bill / Receipt</div>
              <div className="mt-1 text-xs text-zinc-500">
                Order <span className="font-semibold text-zinc-700">{order.id}</span> ·{' '}
                {new Date(order.createdAt).toLocaleString()}
              </div>
            </div>
            <button
              onClick={() => window.print()}
              className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              Print
            </button>
          </div>

          <div className="mt-4 rounded-2xl bg-zinc-50 p-4">
            <div className="text-xs font-semibold text-zinc-500">Customer</div>
            <div className="mt-1 text-sm font-bold text-zinc-900">{auth.user.name}</div>
            <div className="text-sm text-zinc-600">{auth.user.email}</div>
          </div>

          <div className="mt-4 space-y-3">
            {order.items.map((i) => (
              <div
                key={`${i.restaurantId}::${i.itemId}`}
                className="flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-extrabold text-zinc-900">{i.name}</div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {i.restaurantName} · {i.qty} × {formatINR(i.price)}
                  </div>
                </div>
                <div className="text-sm font-black text-zinc-900">{formatINR(i.lineTotal)}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 h-px bg-zinc-200" />
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between text-zinc-700">
              <span>Subtotal</span>
              <span className="font-bold text-zinc-900">{formatINR(order.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-zinc-700">
              <span>Delivery</span>
              <span className="font-bold text-zinc-900">{formatINR(order.deliveryFee)}</span>
            </div>
            <div className="flex items-center justify-between text-zinc-900">
              <span className="font-extrabold">Total</span>
              <span className="text-lg font-black">{formatINR(order.total)}</span>
            </div>
          </div>
        </div>
      </section>

      <aside className="lg:sticky lg:top-24">
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-extrabold text-zinc-900">Scan to pay</div>
          <p className="mt-1 text-sm text-zinc-600">
            Use your banking app to scan this QR code.
          </p>

          <div className="mt-4 grid place-items-center rounded-2xl bg-zinc-50 p-5">
            <QRCodeCanvas value={qrValue} size={220} includeMargin />
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-zinc-300 bg-white p-4 text-xs text-zinc-600">
            <div className="font-semibold text-zinc-800">QR payload</div>
            <div className="mt-1 break-words">{qrValue}</div>
          </div>

          <button
            onClick={() => cart.clear()}
            className="mt-5 w-full rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700"
          >
            Payment done (clear cart)
          </button>

          <p className="mt-2 text-xs text-zinc-500">
            Demo QR only — no real payment gateway connected.
          </p>
        </div>
      </aside>
    </div>
  )
}

