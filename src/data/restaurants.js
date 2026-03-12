export const IMAGES = {
  delivery: [
    'https://images.unsplash.com/photo-1580674287063-c8d1d58d7546?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1400&q=60',
  ],
  burgers: [
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=60',
  ],
  pizza: [
    'https://images.unsplash.com/photo-1548365328-9f547dbf14b5?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=1400&q=60',
  ],
  shawarma: [
    'https://images.unsplash.com/photo-1604908553959-0f81f3fdc6c2?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1625944525533-473f1a3f2b07?auto=format&fit=crop&w=1400&q=60',
  ],
  sushi: [
    'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1563612116891-7d4a2fbb636e?auto=format&fit=crop&w=1400&q=60',
  ],
  healthy: [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=60',
  ],
  dessert: [
    'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1400&q=60',
  ],
  coffee: [
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=60',
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=60',
  ],
}


export const CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'burgers', name: 'Burgers' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'shawarma', name: 'Shawarma' },
  { id: 'sushi', name: 'Sushi' },
  { id: 'healthy', name: 'Healthy' },
  { id: 'dessert', name: 'Dessert' },
  { id: 'coffee', name: 'Coffee' },
]

export const CATEGORY_CARDS = [
  { id: 'burgers', name: 'Burgers', image: IMAGES.burgers[0] },
  { id: 'pizza', name: 'Pizza', image: IMAGES.pizza[0] },
  { id: 'shawarma', name: 'Shawarma', image: IMAGES.shawarma[0] },
  { id: 'sushi', name: 'Sushi', image: IMAGES.sushi[0] },
  { id: 'healthy', name: 'Healthy', image: IMAGES.healthy[0] },
  { id: 'dessert', name: 'Dessert', image: IMAGES.dessert[0] },
  { id: 'coffee', name: 'Coffee', image: IMAGES.coffee[0] },
]

export const RESTAURANTS = [
  {
    id: 'pasee',
    name: 'Pasee',
    tags: ['burgers', 'pizza', 'shawarma', 'sushi', 'healthy', 'dessert', 'coffee'],
    rating: 4.8,
    deliveryMins: 30,
    deliveryFee: 0,
    heroImage: IMAGES.delivery[1],
    menu: [
      {
        id: 'pasee-classic-burger',
        name: 'Pasee Classic Burger',
        description: 'Beef patty, cheddar, pickles, house sauce.',
        price: 189,
        image: IMAGES.burgers[0],
      },
      {
        id: 'pasee-spicy-chicken',
        name: 'Spicy Chicken Burger',
        description: 'Crispy chicken, spicy mayo, slaw.',
        price: 179,
        image: IMAGES.burgers[1],
      },
      {
        id: 'pasee-fries',
        name: 'Crispy Fries',
        description: 'Sea salt, paprika.',
        price: 89,
        image:
          'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1400&q=60',
      },
      {
        id: 'pasee-margherita',
        name: 'Margherita Pizza',
        description: 'Tomato, mozzarella, basil.',
        price: 249,
        image: IMAGES.pizza[0],
      },
      {
        id: 'pasee-pepperoni',
        name: 'Pepperoni Pizza',
        description: 'Loaded pepperoni, mozzarella, oregano.',
        price: 299,
        image: IMAGES.pizza[1],
      },
      {
        id: 'pasee-shawarma-wrap',
        name: 'Chicken Shawarma Wrap',
        description: 'Garlic, pickles.',
        price: 159,
        image: IMAGES.shawarma[0],
      },
      {
        id: 'pasee-sushi-set',
        name: 'Salmon Sushi Set',
        description: 'Nigiri + rolls.',
        price: 449,
        image: IMAGES.sushi[0],
      },
      {
        id: 'pasee-healthy-bowl',
        name: 'Healthy Bowl',
        description: 'Greens, quinoa, lemon.',
        price: 229,
        image: IMAGES.healthy[0],
      },
      {
        id: 'pasee-kunafa',
        name: 'Kunafa',
        description: 'Cheese + syrup.',
        price: 199,
        image:
          'https://images.unsplash.com/photo-1619112908008-4f6c4c4b7a1a?auto=format&fit=crop&w=1400&q=60',
      },
      {
        id: 'pasee-latte',
        name: 'Latte',
        description: 'Single-origin espresso.',
        price: 129,
        image: IMAGES.coffee[0],
      },
    ],
  },
]

export function getRestaurantById(id) {
  return RESTAURANTS.find((r) => r.id === id) || null
}
