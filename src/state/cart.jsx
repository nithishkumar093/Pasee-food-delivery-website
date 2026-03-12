import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CART_STORAGE_KEY = 'pasee_cart_v1'

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

function loadInitialCart() {
  const raw = localStorage.getItem(CART_STORAGE_KEY)
  const parsed = raw ? safeParse(raw) : null
  if (!parsed || typeof parsed !== 'object') return { itemsByKey: {} }
  if (!parsed.itemsByKey || typeof parsed.itemsByKey !== 'object') return { itemsByKey: {} }
  return { itemsByKey: parsed.itemsByKey }
}

function keyFor(item) {
  return `${item.restaurantId}::${item.itemId}`
}

function toArray(itemsByKey) {
  return Object.values(itemsByKey)
}

function cartSubtotal(itemsByKey) {
  return toArray(itemsByKey).reduce((sum, i) => sum + i.price * i.qty, 0)
}

function cartCount(itemsByKey) {
  return toArray(itemsByKey).reduce((sum, i) => sum + i.qty, 0)
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const k = keyFor(action.payload)
      const existing = state.itemsByKey[k]
      const next = {
        ...state.itemsByKey,
        [k]: existing
          ? { ...existing, qty: existing.qty + 1 }
          : { ...action.payload, qty: 1 },
      }
      return { ...state, itemsByKey: next }
    }
    case 'SET_QTY': {
      const { restaurantId, itemId, qty } = action.payload
      const k = `${restaurantId}::${itemId}`
      const existing = state.itemsByKey[k]
      if (!existing) return state
      if (qty <= 0) {
        const next = { ...state.itemsByKey }
        delete next[k]
        return { ...state, itemsByKey: next }
      }
      return {
        ...state,
        itemsByKey: { ...state.itemsByKey, [k]: { ...existing, qty } },
      }
    }
    case 'CLEAR': {
      return { ...state, itemsByKey: {} }
    }
    default:
      return state
  }
}

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialCart)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ itemsByKey: state.itemsByKey }))
  }, [state.itemsByKey])

  const api = useMemo(() => {
    const items = toArray(state.itemsByKey)
    const subtotal = cartSubtotal(state.itemsByKey)
    const count = cartCount(state.itemsByKey)

    return {
      items,
      subtotal,
      count,
      add(item) {
        dispatch({ type: 'ADD', payload: item })
      },
      setQty({ restaurantId, itemId, qty }) {
        dispatch({ type: 'SET_QTY', payload: { restaurantId, itemId, qty } })
      },
      clear() {
        dispatch({ type: 'CLEAR' })
      },
    }
  }, [state.itemsByKey])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within <CartProvider>')
  return ctx
}
