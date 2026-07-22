import { createContext, useContext, useEffect, useState, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Linkedin, Github, Phone } from 'lucide-react'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ExperiencePage from './pages/ExperiencePage'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'

/* ── Theme context ──────────────────────────────────────────── */
const ThemeCtx = createContext({ isDark: true, toggle: () => {} })
export const useTheme = () => useContext(ThemeCtx)

function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      const s = localStorage.getItem('av-theme')
      return s ? s === 'dark' : true
    } catch { return true }
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', isDark)
    try { localStorage.setItem('av-theme', isDark ? 'dark' : 'light') } catch {}
  }, [isDark])

  return (
    <ThemeCtx.Provider value={{ isDark, toggle: () => setIsDark(d => !d) }}>
      {children}
    </ThemeCtx.Provider>
  )
}

/* ── Custom cursor ──────────────────────────────────────────── */
/* The real OS cursor stays visible — it's rendered by the hardware/compositor
   with zero latency, which no JS-positioned DOM element can ever quite match.
   Fighting that by hiding it and drawing a replacement is what caused the
   perceptible lag before. So the only thing layered on top now is a canvas
   sparkle trail: small particles spawn at most once per animation frame
   (capped, so a fast mouse can't flood it) and fade out over ~600ms. Pure
   black/white so it reads correctly in both themes without any color math. */
const PARTICLE_LIFE_MS = 600

function CustomCursor() {
  const { isDark } = useTheme()
  const canvasRef = useRef(null)
  const pos       = useRef({ x: -100, y: -100 })
  const lastSpawn = useRef({ x: -100, y: -100 })
  const particles = useRef([])
  // Mice/trackpads only — touch devices have no hover trail to speak of.
  const [enabled] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    if (!enabled) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      canvas.width  = window.innerWidth  * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => { pos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMove, { passive: true })

    const color = isDark ? '255,255,255' : '0,0,0'
    const SPACING = 4   // px between spawned particles along the travelled path
    const MAX_SPAWNS_PER_TICK = 8 // safety cap for big jumps/teleports

    // Only clear the small region particles actually occupy, not the whole
    // viewport, every frame. A full-viewport clear on every tick forces the
    // browser to recomposite everything under it — including every
    // backdrop-filter glass card on the page — which measurably drops frame
    // rate in visually heavier sections, which in turn starved this same
    // loop of the ticks it needs to spawn particles. Fewer sections
    // repainted = steady fps = steady trail, everywhere on the page.
    let lastClearRect = null

    let rafId
    const tick = (now) => {
      // Spawn is distance-based, not tick-based: if a slow frame means the
      // mouse covered more ground since the last spawn, backfill enough
      // particles along that segment so density only depends on how far the
      // mouse moved — never on how many animation frames actually fired.
      const dx = pos.current.x - lastSpawn.current.x
      const dy = pos.current.y - lastSpawn.current.y
      const dist = Math.hypot(dx, dy)
      if (dist > SPACING) {
        const count = Math.min(Math.floor(dist / SPACING), MAX_SPAWNS_PER_TICK)
        for (let i = 1; i <= count; i++) {
          const t = i / count
          particles.current.push({
            x: lastSpawn.current.x + dx * t + (Math.random() - 0.5) * 6,
            y: lastSpawn.current.y + dy * t + (Math.random() - 0.5) * 6,
            r: 1 + Math.random() * 1.6,
            vy: -0.25 - Math.random() * 0.35,
            vx: (Math.random() - 0.5) * 0.4,
            born: now,
          })
        }
        lastSpawn.current = { x: pos.current.x, y: pos.current.y }
      }

      if (lastClearRect) {
        ctx.clearRect(lastClearRect.x, lastClearRect.y, lastClearRect.w, lastClearRect.h)
      }

      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
      particles.current = particles.current.filter((p) => {
        const age = now - p.born
        if (age > PARTICLE_LIFE_MS) return false
        const t = age / PARTICLE_LIFE_MS
        p.x += p.vx
        p.y += p.vy
        const r = p.r * (1 - t * 0.4)
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color},${(1 - t) * 0.85})`
        ctx.fill()
        minX = Math.min(minX, p.x - r - 2); maxX = Math.max(maxX, p.x + r + 2)
        minY = Math.min(minY, p.y - r - 2); maxY = Math.max(maxY, p.y + r + 2)
        return true
      })
      lastClearRect = particles.current.length
        ? { x: minX, y: minY, w: maxX - minX, h: maxY - minY }
        : null

      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [enabled, isDark])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100vw', height: '100vh',
        zIndex: 99997, pointerEvents: 'none',
      }}
    />
  )
}

/* ── Fixed side rails — social icons left, email right (vertical) ── */
const railSocial = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shri-akshay-vigram-p-k' },
  { icon: Github,   label: 'GitHub',   href: 'https://github.com/Akshayvigram' },
  { icon: Phone,    label: 'Phone',    href: 'tel:+917826969949' },
]

const railLineDown = { background: 'linear-gradient(to bottom, var(--fg-35), transparent)' }
const railLineUp   = { background: 'linear-gradient(to top, var(--fg-35), transparent)' }

function SideRails() {
  return (
    <div className="fixed bottom-10 right-8 z-40 hidden lg:flex flex-col items-center gap-3 pb-5">
      <div className="w-px h-10" style={railLineUp} />
      {railSocial.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          title={label}
          className="text-fg-40 hover:text-fg hover:-translate-y-1 transition-all duration-200"
        >
          <Icon size={17} strokeWidth={1.75} />
        </a>
      ))}
      <div className="w-px h-6 bg-fg-15" />
      <a
        href="mailto:shriakshayvigram@gmail.com"
        className="text-fg-40 hover:text-fg hover:-translate-y-1 transition-all duration-200 text-xs tracking-wider [writing-mode:vertical-rl]"
      >
        shriakshayvigram@gmail.com
      </a>
      <div className="w-px h-10" style={railLineDown} />
    </div>
  )
}

/* ── Page loader ────────────────────────────────────────────── */
function PageLoader() {
  return (
    <motion.div
      key="loader"
      className="fixed inset-0 z-[99990] flex items-center justify-center bg-bg"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="text-center">
        <motion.div
          className="w-14 h-14 rounded-full border-2 border-fg-20 border-t-fg mx-auto mb-5"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        />
        <motion.p
          className="font-display font-semibold text-fg-40 tracking-widest text-xs uppercase"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          Loading
        </motion.p>
      </div>
    </motion.div>
  )
}

/* ── Scroll to top on route change ─────────────────────────── */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

/* ── Animated route wrapper ─────────────────────────────────── */
function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/"           element={<HomePage />} />
          <Route path="/about"      element={<AboutPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects"   element={<ProjectsPage />} />
          <Route path="/contact"    element={<ContactPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

/* ── App shell ──────────────────────────────────────────────── */
function AppContent() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="noise-overlay relative min-h-screen bg-bg font-body">
      <CustomCursor />
      <ScrollToTop />
      {loaded && <SideRails />}
      <AnimatePresence>{!loaded && <PageLoader />}</AnimatePresence>

      {loaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Navbar />
          <main><AnimatedRoutes /></main>
        </motion.div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  )
}
