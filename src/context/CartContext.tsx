import { useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { products } from '../data/products'
import type { CartItem } from '../types'
import { CartContext, type CartContextValue } from './cartStore'

const STORAGE_KEY = 'ruansa-cart-v1'
const VERSION = 1

type Action =
  | { type: 'add'; productId: string; quantity: number }
  | { type: 'remove'; productId: string }
  | { type: 'setQuantity'; productId: string; quantity: number }
  | { type: 'clear' }

const clampQuantity = (value: unknown): number | null => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  return Math.min(99, Math.max(1, Math.round(value)))
}

const isPurchasable = (productId: string) =>
  products.some((product) => product.id === productId && product.available !== false)

function loadItems(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      (parsed as { version?: unknown }).version !== VERSION ||
      !Array.isArray((parsed as { items?: unknown }).items)
    ) {
      return []
    }

    const seen = new Set<string>()
    const items: CartItem[] = []

    for (const entry of (parsed as { items: unknown[] }).items) {
      if (!entry || typeof entry !== 'object') continue
      const { productId, quantity } = entry as Partial<CartItem>
      if (typeof productId !== 'string' || seen.has(productId) || !isPurchasable(productId)) continue
      const validQuantity = clampQuantity(quantity)
      if (validQuantity === null) continue
      seen.add(productId)
      items.push({ productId, quantity: validQuantity })
    }

    return items
  } catch {
    return []
  }
}

function reducer(items: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'add': {
      const quantity = clampQuantity(action.quantity) ?? 1
      const existing = items.find((item) => item.productId === action.productId)
      if (existing) {
        return items.map((item) =>
          item.productId === action.productId
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item,
        )
      }
      return isPurchasable(action.productId)
        ? [...items, { productId: action.productId, quantity }]
        : items
    }
    case 'remove':
      return items.filter((item) => item.productId !== action.productId)
    case 'setQuantity': {
      const quantity = clampQuantity(action.quantity)
      if (quantity === null) return items
      return items.map((item) =>
        item.productId === action.productId ? { ...item, quantity } : item,
      )
    }
    case 'clear':
      return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [], loadItems)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: VERSION, items }))
    } catch {
      // localStorage unavailable: keep the cart in memory for this session.
    }
  }, [items])

  useEffect(() => {
    if (!announcement) return
    const timer = window.setTimeout(() => setAnnouncement(''), 2500)
    return () => window.clearTimeout(timer)
  }, [announcement])

  const value = useMemo<CartContextValue>(() => {
    const productById = new Map(products.map((product) => [product.id, product]))
    return {
      items,
      addItem: (productId, quantity = 1) => {
        if (!isPurchasable(productId)) return
        dispatch({ type: 'add', productId, quantity })
        const product = productById.get(productId)
        setAnnouncement(`${product?.name ?? 'Produk'} ditambahkan ke keranjang.`)
      },
      removeItem: (productId) => dispatch({ type: 'remove', productId }),
      setQuantity: (productId, quantity) => dispatch({ type: 'setQuantity', productId, quantity }),
      clearCart: () => dispatch({ type: 'clear' }),
      count: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce(
        (total, item) => total + (productById.get(item.productId)?.price ?? 0) * item.quantity,
        0,
      ),
      announcement,
    }
  }, [items, announcement])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
