import React from 'react'
import Navbar from './components/Navbar'
import AppRouter from './routing/AppRouter'
import Footer from './components/Footer'
import Header from './components/Header'

export default function App() {
  return (
    <div style={{ background: '#FFFFFF', color: '#111827' }}>
      <Header />
      <Navbar />
      <AppRouter />
      <Footer />
    </div>
  )
}
