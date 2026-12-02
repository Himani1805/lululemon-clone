import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ShopContext = createContext(null)

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => read('lulu_cart', []))
  const [wishlist, setWishlist] = useState(() => read('lulu_wishlist', []))

  useEffect(() => { localStorage.setItem('lulu_cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('lulu_wishlist', JSON.stringify(wishlist)) }, [wishlist])

  function addToCart(product, qty = 1, size = 'M') {
    setCart((prev) => {
      const key = `${product.id}|${size}`
      const existing = prev.find((i) => i.key === key)
      if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...prev, { key, id: product.id, name: product.name, price: product.price, priceLabel: product.priceLabel, src: product.src, size, qty }]
    })
  }

  function removeFromCart(key) {
    setCart((prev) => prev.filter((i) => i.key !== key))
  }

  function clearCart() {
    setCart([])
  }

  function updateQty(key, qty) {
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)))
  }

  function toggleWishlist(product) {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      if (exists) return prev.filter((p) => p.id !== product.id)
      return [...prev, { id: product.id, name: product.name, priceLabel: product.priceLabel, src: product.src }]
    })
  }

  function isWishlist(id) {
    return wishlist.some((p) => p.id === id)
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0)

  const value = useMemo(
    () => ({ cart, cartCount, cartTotal, wishlist, addToCart, removeFromCart, clearCart, updateQty, toggleWishlist, isWishlist }),
    [cart, wishlist, cartCount, cartTotal]
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used inside ShopProvider')
  return ctx
}
