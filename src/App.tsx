import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Scene from './components/Scene'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Loader from './components/Loader'
import './App.css'

export default function App() {
  const [ready, setReady] = useState(false)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (ready) {
      const t = setTimeout(() => setEntered(true), 600)
      return () => clearTimeout(t)
    }
  }, [ready])

  return (
    <div className="app">
      <div className="scene-layer">
        <Scene />
      </div>

      <div className="grain" />
      <div className="vignette" />

      <AnimatePresence>
        {!ready && <Loader key="loader" />}
      </AnimatePresence>

      <motion.div
        className="ui-layer"
        initial={{ opacity: 0 }}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <Nav />
        <Hero />
        <Footer />
      </motion.div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <span className="dot" />
        <span>Live preview</span>
      </div>
      <div className="footer-center">
        <span>© CliQ 2026 — All rights reserved</span>
      </div>
      <div className="footer-right">
        <a href="#" aria-label="Twitter">TW</a>
        <a href="#" aria-label="Instagram">IG</a>
        <a href="#" aria-label="LinkedIn">IN</a>
      </div>
    </footer>
  )
}
