import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../../state/cart.jsx'
import { formatINR } from '../../lib/money.js'

function QtyButton({ onClick, children, label }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-xl border border-zinc-200 bg-white text-sm font-black text-zinc-800 hover:bg-zinc-50"
    >
      {children}
    </button>
  )
}

function groupByRestaurant(items) {
  const map = new Map()
  for (const item of items) {
    const key = item.restaurantId
    const list = map.get(key) || { restaurantName: item.restaurantName, items: [] }
    list.items.push(item)
    map.set(key, list)
  }
  return [...map.entries()].map(([restaurantId, data]) => ({ restaurantId, ...data }))
}

export function CartPage() {
  const cart = useCart()
  const location = useLocation()
  const from = location.state?.from || '/'

  if (cart.items.length === 0) {
    return (
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
        <div className="text-lg font-black tracking-tight text-zinc-900">Your cart is empty</div>
        <div className="mt-2 text-sm text-zinc-600">Add items from a restaurant menu to begin.</div>
        <div className="mt-5 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700"
          >
            Browse restaurants
          </Link>
        </div>
      </div>
    )
  }

  const groups = groupByRestaurant(cart.items)

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_360px]">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link to={from} className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
              ← Continue shopping
            </Link>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-zinc-900">Your cart</h1>
          </div>
          <button
            onClick={cart.clear}
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
          >
            Clear cart
          </button>
        </div>

        {groups.map((g) => (
          <div key={g.restaurantId} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="text-sm font-extrabold text-zinc-900">{g.restaurantName}</div>
            <div className="mt-4 space-y-3">
              {g.items.map((i) => (
                <div key={`${i.restaurantId}::${i.itemId}`} className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-zinc-900">{i.name}</div>
                    <div className="mt-1 text-xs font-semibold text-zinc-600">
                      {formatINR(i.price)} each
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <QtyButton
                      onClick={() =>
                        cart.setQty({
                          restaurantId: i.restaurantId,
                          itemId: i.itemId,
                          qty: i.qty - 1,
                        })
                      }
                      label="Decrease quantity"
                    >
                      −
                    </QtyButton>
                    <div className="w-8 text-center text-sm font-black text-zinc-900">{i.qty}</div>
                    <QtyButton
                      onClick={() =>
                        cart.setQty({
                          restaurantId: i.restaurantId,
                          itemId: i.itemId,
                          qty: i.qty + 1,
                        })
                      }
                      label="Increase quantity"
                    >
                      +
                    </QtyButton>
                  </div>

                  <div className="text-sm font-black text-zinc-900">
                    {formatINR(i.price * i.qty)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <aside className="lg:sticky lg:top-24">
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-extrabold text-zinc-900">Order summary</div>

          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between text-zinc-700">
              <span>Subtotal</span>
              <span className="font-bold text-zinc-900">{formatINR(cart.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-zinc-700">
              <span>Delivery</span>
              <span className="font-bold text-zinc-900">{formatINR(0)}</span>
            </div>
            <div className="h-px bg-zinc-200" />
            <div className="flex items-center justify-between text-zinc-900">
              <span className="font-extrabold">Total</span>
              <span className="text-lg font-black">{formatINR(cart.subtotal)}</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700"
          >
            Checkout
          </Link>
          <p className="mt-2 text-xs text-zinc-500">
            Frontend demo only — no payment integration included.
          </p>
        </div>
      </aside>
    </div>
  )
}

