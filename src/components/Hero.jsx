import { useState, useEffect, useRef, useId } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { EASE_SMOOTH } from '../lib/motion'

/* ── Hand-drawn underline accent (SVG turbulence wobble, static — cheap) ── */
function SketchUnderline({ className = '' }) {
  const id = useId()
  return (
    <svg className={className} viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
      <filter id={`wobble-u-${id}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.05 0.4" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
      </filter>
      <path d="M4,12 Q100,3 196,10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" filter={`url(#wobble-u-${id})`} />
    </svg>
  )
}

/* ── Role rotator ───────────────────────────────────────────── */
const roles = [
  'Business Development Manager',
  'Technical Lead & Builder',
  'Product Thinker',
  'Full-Stack Developer',
]

function RoleRotator() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % roles.length), 2800)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex items-center gap-2 h-7 overflow-hidden">
      <span className="text-fg-40 font-body text-sm md:text-base shrink-0">I am a</span>
      <div className="relative overflow-hidden h-7 flex-1">
        <AnimatePresence mode="wait">
          <motion.span
            key={roles[index]}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center whitespace-nowrap text-fg font-display font-semibold text-sm md:text-base"
          >
            {roles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ── Portrait — sharp edges, grayscale → color on hover, subtle tilt ── */
function Portrait() {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotX = useSpring(useTransform(y, [-150, 150], [4, -4]), { stiffness: 200, damping: 25 })
  const rotY = useSpring(useTransform(x, [-150, 150], [-4, 4]), { stiffness: 200, damping: 25 })

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    x.set(e.clientX - r.left - r.width / 2)
    y.set(e.clientY - r.top - r.height / 2)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d', perspective: 800 }}
      className="relative w-full max-w-[320px] mx-auto group"
    >
      <div
        className="relative aspect-[4/5] overflow-hidden border border-fg-15"
        style={{ transform: 'translateZ(20px)' }}
      >
        <img
          src="/profile.jpg"
          alt="Akshay Vigram"
          className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-[filter] duration-500 ease-out"
        />
      </div>
      {/* corner ticks — sharp, not rounded, pure monochrome */}
      <div className="absolute -top-2.5 -left-2.5 w-5 h-5 border-t-2 border-l-2 border-fg" />
      <div className="absolute -bottom-2.5 -right-2.5 w-5 h-5 border-b-2 border-r-2 border-fg" />
    </motion.div>
  )
}

/* ── Hero section ───────────────────────────────────────────── */
export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-32 pb-24">
      {/* Faint static dot grid — pure monochrome, texture only */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(var(--fg-10) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="grid lg:grid-cols-[1fr_340px] gap-16 items-center">

          {/* Left */}
          <div className="flex flex-col gap-5">
            {/* Name */}
            <div>
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE_SMOOTH }}
                className="font-hero text-xl md:text-2xl text-fg-50"
              >
                Hi, I'm
              </motion.p>
              <div className="relative inline-block">
                <h1 className="font-hero text-5xl md:text-6xl xl:text-7xl leading-[0.98] tracking-tight text-fg">
                  Shri Akshay Vigram.
                </h1>
                <div aria-hidden="true" className="name-reveal-veil pointer-events-none" />
              </div>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.5, ease: EASE_SMOOTH }}
              className="font-hero text-xl md:text-2xl text-fg-70"
            >
              The Builder who{' '}
              <span className="relative inline-block text-fg font-semibold">
                closes
                <SketchUnderline className="absolute left-0 -bottom-2 w-full h-3 text-fg" />
              </span>{' '}
              deals.
            </motion.p>

            {/* Role rotator */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.9, ease: EASE_SMOOTH }}>
              <RoleRotator />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05, ease: EASE_SMOOTH }}
              className="text-fg-55 font-body text-base md:text-lg leading-relaxed max-w-lg"
            >
              Pre-final year IT student who built software, led teams, and landed a BDM role
              at a tech company — all before graduation. I operate at the intersection of
              code and commerce, turning ideas into products and products into partnerships.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.2, ease: EASE_SMOOTH }}
              className="flex flex-wrap gap-3 mt-1"
            >
              <Link
                to="/contact"
                className="px-7 py-3.5 font-display font-semibold text-sm inline-flex items-center bg-fg text-bg hover:opacity-80 transition-opacity duration-250"
              >
                Let's Connect
              </Link>
              <Link
                to="/projects"
                className="px-7 py-3.5 font-display font-semibold text-sm border border-fg-20 text-fg-70 hover:border-fg hover:text-fg transition-colors duration-250 inline-flex items-center"
              >
                View My Work
              </Link>
            </motion.div>
          </div>

          {/* Right — portrait */}
          <div className="hidden lg:flex justify-center items-center lg:-ml-8" style={{ perspective: 1200 }}>
            <motion.div
              initial={{ opacity: 0, x: 40, rotateY: -75 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              // A symmetric ease-in-out here (not the shared EASE_SMOOTH) —
              // that curve front-loads motion into the first ~20% of the
              // duration, which would make this flip look almost instant
              // instead of turning slowly and visibly like intended.
              transition={{
                rotateY: { duration: 1.7, delay: 0.4, ease: [0.65, 0, 0.35, 1] },
                opacity: { duration: 1.0, delay: 0.4 },
                x: { duration: 1.7, delay: 0.4, ease: [0.65, 0, 0.35, 1] },
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Portrait />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
