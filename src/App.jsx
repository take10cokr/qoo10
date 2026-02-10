import { useState } from 'react'
import Calculator from './components/Calculator'
import './index.css' // Ensure global styles are applied

function App() {
  return (
    <div className="app-container">
      <header style={{
        textAlign: 'center',
        padding: '2rem 1rem',
        background: 'linear-gradient(to right, #6366f1, #818cf8)',
        color: 'white',
        marginBottom: '2rem',
        borderRadius: '0 0 2rem 2rem',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
      }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'white' }}>Qoo10 마진 계산기 ✈️</h1>
        <p>한국 셀러를 위한 쉽고 빠른 수익 계산</p>
      </header>

      <main className="container">
        <Calculator />
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-sub)', fontSize: '0.875rem' }}>
        <p>© 2026 Youngja's Magic Design. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
