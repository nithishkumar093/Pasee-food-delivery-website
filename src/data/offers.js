import { IMAGES } from './restaurants.js'

const ALL_OFFERS = [
  {
    id: 'combo-burger-fries',
    title: 'Burger + Fries Combo',
    subtitle: 'Save 15% today',
    tag: 'Limited',
    image: IMAGES.burgers[0],
    accent: 'from-amber-500 to-orange-500',
  },
  {
    id: 'pizza-bogo',
    title: 'Buy 1 Get 1 Pizza',
    subtitle: 'On medium pizzas',
    tag: 'Hot',
    image: IMAGES.pizza[1],
    accent: 'from-rose-500 to-pink-500',
  },
  {
    id: 'shawarma-deal',
    title: 'Shawarma Deal',
    subtitle: 'Wrap + drink offer',
    tag: 'Value',
    image: IMAGES.shawarma[0],
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'sushi-night',
    title: 'Sushi Night',
    subtitle: 'Flat ₹80 off',
    tag: 'Tonight',
    image: IMAGES.sushi[0],
    accent: 'from-indigo-500 to-sky-500',
  },
  {
    id: 'healthy-bowl',
    title: 'Healthy Bowl',
    subtitle: 'Free add-on topping',
    tag: 'Fresh',
    image: IMAGES.healthy[0],
    accent: 'from-lime-500 to-emerald-500',
  },
  {
    id: 'dessert-happy',
    title: 'Dessert Happy Hour',
    subtitle: 'Sweet cravings discount',
    tag: 'Sweet',
    image: IMAGES.dessert[1],
    accent: 'from-fuchsia-500 to-violet-500',
  },
  {
    id: 'coffee-perk',
    title: 'Coffee Perk',
    subtitle: 'Get ₹30 off latte',
    tag: 'Daily',
    image: IMAGES.coffee[0],
    accent: 'from-zinc-700 to-zinc-900',
  },
  {
    id: 'delivery-free',
    title: 'Free Delivery',
    subtitle: 'On orders above ₹499',
    tag: 'Free',
    image: IMAGES.delivery[0],
    accent: 'from-emerald-600 to-emerald-500',
  },
  {
    id: 'family-feast',
    title: 'Family Feast',
    subtitle: 'Big box savings',
    tag: 'Best',
    image: IMAGES.pizza[0],
    accent: 'from-cyan-600 to-blue-600',
  },
  {
    id: 'midnight-snack',
    title: 'Midnight Snack',
    subtitle: 'Extra 10% after 10 PM',
    tag: 'Late',
    image: IMAGES.burgers[1],
    accent: 'from-purple-600 to-indigo-700',
  },
]

function daySeed(date = new Date()) {
  const y = date.getFullYear()
  const m = date.getMonth() + 1
  const d = date.getDate()
  return Number(`${y}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`)
}

export function getDailyOffers(date = new Date(), count = 4) {
  const seed = daySeed(date)
  const start = seed % ALL_OFFERS.length
  const out = []
  for (let i = 0; i < Math.min(count, ALL_OFFERS.length); i += 1) {
    out.push(ALL_OFFERS[(start + i) % ALL_OFFERS.length])
  }
  return out
}

