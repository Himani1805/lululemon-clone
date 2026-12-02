import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import AppRouter from './routing/AppRouter'
import Footer from './components/Footer'
import Header from './components/Header'

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 60, background: '#111827', color: '#fff', border: 'none', width: 48, height: 48, borderRadius: 999, fontSize: 20, boxShadow: '0 8px 20px rgba(0,0,0,0.2)', cursor: 'pointer' }}
    >
      ↑
    </button>
  )
}

export default function App() {
  return (
    <div style={{ background: '#FFFFFF', color: '#111827' }}>
      <Header />
      <Navbar />
      <AppRouter />
      <Footer />
      <BackToTop />
    </div>
  )
}
