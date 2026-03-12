import { useState } from 'react'
import { FOOD_ITEMS } from '../../data/FoodItem.js'
import { useCart } from '../../state/cart.jsx'
import { formatINR } from '../../lib/money.js'
import paseedelivery from '../../assets/paseedelivery.png'
import dailyUpdateBanner from '../../assets/daily_update_banner.png'

function classNames(...xs) {
  return xs.filter(Boolean).join(' ')
}

function FoodCard({ item }) {
  const cart = useCart(); // <-- initialize cart here

  return (
    <div className="group overflow-hidden rounded-[2rem] border border-zinc-200 bg-white p-2 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      
      {/* Display all images */}
      <div className="grid grid-cols-2 gap-1 rounded-[1.5rem] overflow-hidden bg-zinc-100">
        {item.image.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`${item.name} ${index + 1}`}
            className="h-24 w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ))}
      </div>

      {/* Food info */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black tracking-tight text-zinc-900">{item.name}</h3>
          <div className="text-lg font-black text-emerald-600">{formatINR(item.price)}</div>
        </div>
        <p className="mt-1 text-sm text-zinc-500">Freshly prepared and delivered hot.</p>

        <button
          onClick={() =>
            cart.add({
              restaurantId: 'pasee',
              itemId: item.id,
              name: item.name,
              price: item.price,
              restaurantName: 'Pasee'
            })
          }
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 py-3 text-sm font-black text-white transition hover:bg-emerald-600 active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export function HomePage() {
  const [category, setCategory] = useState('all')

  const filteredItems = category === 'all' 
    ? FOOD_ITEMS 
    : FOOD_ITEMS.filter(i => i.name.toLowerCase().includes(category.toLowerCase()))

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-emerald-950 shadow-2xl">
        <div className="absolute inset-0 z-0 opacity-60">
          <img
            src={dailyUpdateBanner}
            alt="Pasee Daily Update"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/60 to-transparent" />
        </div>
        
        <div className="relative z-10 flex flex-col gap-6 p-8 sm:p-14 lg:w-2/3">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-emerald-300 backdrop-blur-xl ring-1 ring-white/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              PASEE DAILY UPDATE
            </div>
            <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl">
              Delicious Meals <br /> 
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Direct to You.</span>
            </h1>
            <p className="max-w-md text-lg font-medium leading-relaxed text-emerald-50/70">
              Explore our fresh collection of pizzas, burgers, shawarma, and more. Quality taste, lightning fast delivery.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => document.getElementById('food-grid')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative flex items-center gap-2 overflow-hidden rounded-2xl bg-emerald-500 px-8 py-4 text-sm font-black text-white shadow-xl shadow-emerald-950/40 transition-all hover:bg-emerald-400 hover:scale-[1.02] active:scale-95"
            >
              <span>Explore Menu</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-6 py-4 text-sm font-bold text-white backdrop-blur-xl ring-1 ring-white/10">
              <span className="text-emerald-400">Delivering to</span>
              <span className="font-black">Downtown</span>
            </div>
          </div>
        </div>
      </section>

      <div id="food-grid" className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-zinc-900">Featured Menu</h2>
            <p className="text-sm text-zinc-500">Pick your favorite and we'll handle the rest.</p>
          </div>
          <div className="flex gap-2">
            {['All', 'Pizza', 'Burger', 'Shawarma', 'Sushi', 'Desserts', 'Coffee'].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c === 'All' ? 'all' : c)}
                className={classNames(
                  'rounded-full px-5 py-2 text-xs font-black transition',
                  (c === 'All' ? category === 'all' : category === c)
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                    : 'bg-white text-zinc-600 ring-1 ring-zinc-200 hover:bg-zinc-50'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </div>


      <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-2xl bg-zinc-100">
            <img
              src={paseedelivery}
              alt="Pasee food delivery"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-black tracking-tight text-zinc-900">Why choose Pasee?</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Great food, fast delivery, and daily updates to keep your palate excited.
              </p>
            </div>

            <div className="grid gap-3">
              <div className="flex gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white font-black">
                  <span aria-hidden>✨</span>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-zinc-900">Daily Updates</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Fresh menus and new culinary discoveries every single day.
                  </div>
                </div>
              </div>

              <div className="flex gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-500 text-white font-black">
                  <span aria-hidden>⚡</span>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-zinc-900">Fast delivery</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Swift delivery to bring your favorites to your doorstep.
                  </div>
                </div>
              </div>

              <div className="flex gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-zinc-900 text-white font-black">
                  ★
                </div>
                <div>
                  <div className="text-sm font-extrabold text-zinc-900">Highest Quality</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Sourced from the best ingredients to ensure premium taste.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

