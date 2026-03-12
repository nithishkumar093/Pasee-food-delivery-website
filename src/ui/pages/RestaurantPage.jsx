import { Link, useParams } from 'react-router-dom'
import { getRestaurantById } from '../../data/restaurants.js'
import { formatINR } from '../../lib/money.js'
import { useCart } from '../../state/cart.jsx'

function MenuItemCard({ restaurant, item }) {
  const cart = useCart()

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-zinc-100 ring-1 ring-zinc-200">
            {item.image ? (
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" loading="lazy" />
            ) : null}
          </div>
          <div className="min-w-0">
          <div className="text-sm font-extrabold tracking-tight text-zinc-900">{item.name}</div>
          <div className="mt-1 text-sm text-zinc-600">{item.description}</div>
          <div className="mt-3 text-sm font-black text-zinc-900">{formatINR(item.price)}</div>
          </div>
        </div>
        <button
          onClick={() =>
            cart.add({
              restaurantId: restaurant.id,
              restaurantName: restaurant.name,
              itemId: item.id,
              name: item.name,
              price: item.price,
            })
          }
          className="shrink-0 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700"
        >
          Add
        </button>
      </div>
    </div>
  )
}

export function RestaurantPage() {
  const { restaurantId } = useParams()
  const cart = useCart()
  const restaurant = getRestaurantById(restaurantId)

  if (!restaurant) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
        <div className="text-base font-extrabold text-zinc-900">Restaurant not found</div>
        <div className="mt-3">
          <Link to="/" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
            Back to home
          </Link>
        </div>
      </div>
    )
  }

  const deliveryLabel =
    restaurant.deliveryFee === 0 ? 'Free delivery' : `${formatINR(restaurant.deliveryFee)} delivery`

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
        <div className="aspect-[16/7] bg-zinc-100">
          <img
            src={restaurant.heroImage}
            alt={restaurant.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <Link to="/" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
                ← Back
              </Link>
              <h1 className="mt-2 text-2xl font-black tracking-tight text-zinc-900">
                {restaurant.name}
              </h1>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-600">
                <span className="rounded-full bg-zinc-100 px-2 py-1">
                  {restaurant.rating.toFixed(1)} ★
                </span>
                <span className="rounded-full bg-zinc-100 px-2 py-1">{restaurant.deliveryMins} mins</span>
                <span className="rounded-full bg-zinc-100 px-2 py-1">{deliveryLabel}</span>
              </div>
            </div>
            <Link
              to="/cart"
              className="inline-flex items-center justify-center rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-extrabold text-zinc-900 shadow-sm hover:bg-zinc-50"
            >
              View cart ({cart.count})
            </Link>
          </div>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-extrabold tracking-tight text-zinc-900">Menu</h2>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {restaurant.menu.map((item) => (
            <MenuItemCard key={item.id} restaurant={restaurant} item={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

