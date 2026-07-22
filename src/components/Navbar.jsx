import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../App'

const links = [
  { label: 'About',      href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects',   href: '/projects' },
  { label: 'Contact',    href: '/contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const { isDark, toggle }        = useTheme()
  const location                  = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <>
      <motion.header
        className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
        style={{
          background:    scrolled ? 'var(--glass-bg)'           : 'transparent',
          backdropFilter:scrolled ? 'blur(20px)'                : 'none',
          borderBottom:  scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo-mark.png" alt="Shri Akshay Vigram" className="logo-mark h-7 w-auto" />
            <span className="text-fg-30 text-sm font-normal">/ Portfolio</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {links.map((link) => {
              const active = location.pathname === link.href
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className="relative text-sm font-medium text-fg-60 hover:text-fg transition-colors duration-250 group"
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 h-[1.5px] bg-fg transition-all duration-300 group-hover:w-full"
                    style={{ width: active ? '100%' : '0%' }}
                  />
                </Link>
              )
            })}

            {/* Theme toggle */}
            <motion.button
              onClick={toggle}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-fg-60 hover:text-fg transition-colors duration-250"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDark
                  ? <motion.span key="sun"  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><Sun size={15} /></motion.span>
                  : <motion.span key="moon" initial={{ rotate:  90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate:-90, opacity: 0 }} transition={{ duration: 0.2 }}><Moon size={15} /></motion.span>
                }
              </AnimatePresence>
            </motion.button>

            <motion.a
              href="/resume.pdf"
              download="Akshay_Vigram_Resume.pdf"
              className="text-sm font-semibold px-4 py-2 rounded-full border border-fg-40 text-fg hover:bg-fg hover:text-bg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Resume
            </motion.a>
          </nav>

          {/* Mobile row */}
          <div className="md:hidden flex items-center gap-3">
            <motion.button
              onClick={toggle}
              className="w-8 h-8 rounded-full glass flex items-center justify-center text-fg-60"
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </motion.button>
            <button
              className="text-fg-70 hover:text-fg"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[65px] inset-x-0 z-40 glass border-b border-fg-10 md:hidden"
          >
            <nav className="flex flex-col px-6 py-5 gap-4">
              {links.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === link.href ? 'text-fg font-semibold' : 'text-fg-60 hover:text-fg'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/resume.pdf"
                download="Akshay_Vigram_Resume.pdf"
                className="text-sm font-semibold px-4 py-2 rounded-full border border-fg-40 text-fg text-center mt-1"
              >
                Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
