import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Main from '../components/main_section/Main'
import CartPage from '../pages/CartPage'
import ProductPage from '../pages/ProductPage'
import ShopPage from '../pages/ShopPage'
import WishlistPage from '../pages/WishlistPage'
import CheckoutPage from '../pages/CheckoutPage'
import LoginPage from '../pages/LoginPage'

export default function AppRouter() {
  return (
    <Routes>
      <Route path='/' element={<Main />} />
      <Route path='/shop' element={<ShopPage />} />
      <Route path='/product/:id' element={<ProductPage />} />
      <Route path='/cart' element={<CartPage />} />
      <Route path='/checkout' element={<CheckoutPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/wishlist' element={<WishlistPage />} />
    </Routes>
  )
}
