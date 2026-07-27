import { useState, useRef, useEffect, useId, useMemo } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { Briefcase, Code, TrendingUp, Coffee, Clock } from 'lucide-react'
import { TrendUp as PhTrendUp, Code as PhCode, Briefcase as PhBriefcase, Coffee as PhCoffee } from '@phosphor-icons/react'
import { EASE_SMOOTH } from '../lib/motion'

const companies = [
  {
    id:          'azhizen',
    company:     'Azhizen Solutions Pvt. Ltd.',
    location:    'Tiruchengode, Tamil Nadu',
    companyDesc: 'Ed-tech & software solutions · 3 verticals: Solutions, Academy, Media',
    primary:     true,
    roles: [
      {
        title:        'Business Development Manager',
        short:        'BDM · Now',
        period:       'May 2026 – Present',
        icon:         TrendingUp,
        cardIcon:     PhTrendUp,
        badge:        'Current',
        bullets: [
          'Reached 200+ prospective clients and colleges across Tamil Nadu',
          'Closed 4–5 partnerships end-to-end — proposal through signed deal',
          'Leading strategy across Solutions, Academy, and Media',
        ],
        stats: [
          { label: 'Reached',     value: '200+' },
          { label: 'Closed',      value: '4–5' },
          { label: 'Scope',       value: 'Statewide' },
        ],
        impact: 'Acquisition & strategy lead',
      },
      {
        title:        'Team Lead & Developer',
        short:        'Team Lead',
        period:       'Aug 2025 – Apr 2026',
        icon:         Code,
        cardIcon:     PhCode,
        badge:        'Leadership',
        bullets: [
          'Led a team of 6–7 developers across 3+ simultaneous biomedical & software projects',
          'Owned sprint planning, code reviews, and mentoring for interns',
          'Bridged engineering execution with stakeholder delivery timelines',
        ],
        stats: [
          { label: 'Team Size', value: '6–7' },
          { label: 'Projects',  value: '3+' },
          { label: 'Domain',    value: 'Biomedical' },
        ],
        impact: '3+ projects, parallel delivery',
      },
      {
        title:        'Developer Intern',
        short:        'Dev Intern',
        period:       'Feb 2025 – Jul 2025',
        icon:         Briefcase,
        cardIcon:     PhBriefcase,
        badge:        'Foundation',
        bullets: [
          'Built full-stack features for biomedical device applications',
          'Optimized modules for system efficiency across client projects',
          'Hands-on with production codebases from day one',
        ],
        stats: [
          { label: 'Track',     value: 'R&D + Dev' },
          { label: 'Domain',    value: 'Biomedical' },
          { label: 'Codebase',  value: 'Production' },
        ],
        impact: 'System efficiency improved',
      },
    ],
  },
  {
    id:          'ets',
    company:     'ETS Academy',
    location:    'Erode, Tamil Nadu',
    companyDesc: 'Technology training institute',
    primary:     false,
    roles: [
      {
        title:        'Java Fundamentals Intern',
        short:        'Internship',
        period:       '15 Days',
        icon:         Coffee,
        cardIcon:     PhCoffee,
        badge:        'Internship',
        bullets: [
          'Core Java, OOP, Collections, Exceptions, File I/O',
          'Built a Smart CGPA Calculator as capstone project',
        ],
        stats: [
          { label: 'Duration', value: '15 Days' },
          { label: 'Stack',    value: 'Core Java' },
          { label: 'Output',   value: 'CGPA Tool' },
        ],
        impact: 'Core Java certified',
      },
    ],
  },
]

// Chronological ascending (oldest → newest) — mirrors the actual career arc.
// This order feeds the arc graphic (its curve rises left-to-right, oldest to
// current), so it stays chronological even though the reel below displays
// a different order.
const frames = [
  { ...companies[1].roles[0], company: companies[1].company },
  ...companies[0].roles.slice().reverse().map(r => ({ ...r, company: companies[0].company })),
]

// Reel display order: most recent first. Leading with the current, most
// impressive role makes for a stronger opening than starting on the earliest
// (and least eye-catching) one — the reel then unwinds backward through the
// career arc from there.
const reelFrames = frames.slice().reverse()

// Extra scroll (in vh) held purely on the last reel frame once it's centered,
// before the section unpins — a graceful release instead of the pin cutting
// off the final card the instant it comes into focus.
const DWELL_VH = 60

function useIsDesktop(query = '(min-width: 900px)') {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return isDesktop
}

function Badge({ label, current }) {
  return (
    <span
      className={`text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider border shrink-0 ${
        current ? 'bg-fg text-bg border-fg' : 'bg-fg-10 text-fg-70 border-fg-20'
      }`}
    >
      {label}
    </span>
  )
}

/* ── Desktop: pinned horizontal reel, driven by vertical scroll ──────── */
/* A frame's own content fades/settles into focus as it nears center-screen,
   rather than just riding along flat — this is what actually reads as
   "smooth" rather than a mechanical 1:1 scroll-to-position mapping. */
function FrameContent({ f, i, n, progress }) {
  const CardIcon = f.cardIcon
  const current = f.badge === 'Current'
  const center = n > 1 ? i / (n - 1) : 0
  const half   = n > 1 ? 1 / (n - 1) : 1
  const opacity = useTransform(progress, [center - half, center, center + half], [0.25, 1, 0.25])
  const scale   = useTransform(progress, [center - half, center, center + half], [0.92, 1, 0.92])
  const y       = useTransform(progress, [center - half, center, center + half], [18, 0, 18])

  return (
    <motion.div style={{ opacity, scale, y }} className="max-w-3xl w-full relative">
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="relative w-14 h-14 shrink-0">
          <div className={`absolute -inset-2 rounded-2xl blur-lg ${current ? 'bg-fg-20' : 'bg-fg-10'}`} />
          <div className="relative w-14 h-14 rounded-2xl bg-fg-05 border border-fg-10 flex items-center justify-center">
            <CardIcon weight="duotone" size={26} className="text-fg" />
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-2 rounded-full border border-fg-25 bg-fg-10 px-3.5 py-1.5 text-sm md:text-base font-mono font-bold tracking-wide text-fg">
            <Clock size={14} />
            {f.period}
          </span>
          <span className="text-fg-45 text-xs uppercase tracking-widest">{f.company}</span>
        </div>
        <Badge label={f.badge} current={current} />
      </div>

      <h3 className="font-display font-bold text-4xl md:text-6xl text-fg leading-[1.05] mb-6">
        {f.title}
      </h3>

      <ul className="space-y-2.5 mb-7">
        {f.bullets.map(b => (
          <li key={b} className="flex items-start gap-2.5 text-sm md:text-base text-fg-60">
            <span className="mt-2 w-1 h-1 rounded-full bg-fg-40 shrink-0" />
            <span className="leading-relaxed">{b}</span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-3 gap-3 mb-6 max-w-lg">
        {f.stats.map(s => (
          <div
            key={s.label}
            className={`group rounded-2xl border px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 ${
              current ? 'border-fg-20 bg-fg-10 hover:border-fg-30' : 'border-fg-10 bg-fg-05 hover:border-fg-20'
            }`}
          >
            <div className={`h-0.5 w-4 rounded-full mb-2 transition-all duration-300 group-hover:w-6 ${current ? 'bg-fg-60' : 'bg-fg-30'}`} />
            <p className="text-fg-30 text-[10px] uppercase tracking-wider">{s.label}</p>
            <p className="font-display font-bold text-fg text-base md:text-lg mt-0.5 truncate">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-fg-60" />
        <span className="text-xs font-medium text-fg-60">{f.impact}</span>
      </div>
    </motion.div>
  )
}

function Reel() {
  const containerRef = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] })
  // Springed rather than wired 1:1 to the wheel — scroll input still drives it,
  // but the motion settles with a touch of inertia instead of snapping exactly
  // to the scroll position every frame.
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 55, damping: 20, mass: 0.5 })

  // Total pinned scroll now includes DWELL_VH of extra "hold" at the tail. mainEnd
  // is the fraction of the (now longer) 0-1 progress range where the frame-to-frame
  // rail actually finishes — chosen so the original per-frame pacing (in vh) is
  // preserved exactly; only the added dwell scroll is new. Beyond mainEnd, railProgress
  // clamps at 1, so the last frame just sits still and centered until the pin releases.
  const pinnedVHOrig = reelFrames.length * 130 - 100
  const pinnedVHNew  = reelFrames.length * 130 + DWELL_VH - 100
  const mainEnd = pinnedVHOrig / pinnedVHNew
  const railProgress = useTransform(smoothProgress, v => Math.min(v / mainEnd, 1))

  const x = useTransform(railProgress, [0, 1], ['0vw', `-${(reelFrames.length - 1) * 100}vw`])
  const barWidth = useTransform(railProgress, [0, 1], ['0%', '100%'])

  const activeRef = useRef(0)
  useMotionValueEvent(railProgress, 'change', v => {
    const next = Math.min(reelFrames.length - 1, Math.max(0, Math.round(v * (reelFrames.length - 1))))
    activeRef.current = next
    setActive(next)
  })

  const jumpTo = (i) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollRange = el.offsetHeight - window.innerHeight
    const targetProgress = (i / (reelFrames.length - 1)) * mainEnd
    window.scrollTo({ top: containerTop + targetProgress * scrollRange, behavior: 'smooth' })
  }

  // Shared between the wheel-jack below and the scroll-end fallback so the two
  // navigation paths never both fire a jump for the same gesture.
  const navLockRef = useRef(false)
  const lockNav = () => {
    navLockRef.current = true
    setTimeout(() => { navLockRef.current = false }, 750)
  }

  // Primary navigation: one decisive wheel/trackpad gesture = exactly one card,
  // regardless of how far it physically scrolls — this is what makes a short
  // scroll still produce a full, smooth transition instead of stalling partway.
  // Only takes over once the reel is actually pinned (container filling the
  // viewport); at the first/last card it lets the gesture pass through as normal
  // scroll so the section can pin/unpin naturally.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const onWheel = (e) => {
      if (e.deltaY === 0) return
      const rect = el.getBoundingClientRect()
      const pinned = rect.top <= 0 && rect.bottom > window.innerHeight
      if (!pinned) return

      const goingDown = e.deltaY > 0
      const current = activeRef.current
      if (goingDown && current >= reelFrames.length - 1) return
      if (!goingDown && current <= 0) return

      e.preventDefault()
      if (navLockRef.current) return
      lockNav()
      jumpTo(current + (goingDown ? 1 : -1))
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [])

  // Fallback for navigation that doesn't fire wheel events (keyboard, scrollbar
  // drag) — snaps to the nearest card once scrolling actually stops, so those
  // input methods still land cleanly instead of resting mid-transition. Gated on
  // real scroll-end rather than mid-scroll so it can't fight the gesture itself.
  useEffect(() => {
    const supportsScrollEnd = 'onscrollend' in window
    let fallbackTimer

    const trySnap = () => {
      if (navLockRef.current) return
      const raw = scrollYProgress.get()
      if (raw <= 0 || raw >= mainEnd) return
      const nearest = Math.round((raw / mainEnd) * (reelFrames.length - 1))
      lockNav()
      jumpTo(nearest)
    }

    if (supportsScrollEnd) {
      window.addEventListener('scrollend', trySnap)
      return () => window.removeEventListener('scrollend', trySnap)
    }

    const onScroll = () => {
      clearTimeout(fallbackTimer)
      fallbackTimer = setTimeout(trySnap, 140)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(fallbackTimer)
    }
  }, [mainEnd])

  return (
    <div ref={containerRef} style={{ height: `${reelFrames.length * 130 + DWELL_VH}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 dot-bg pointer-events-none" />

        {/* Persistent chrome — offset below the fixed navbar (~65px) */}
        <div className="absolute top-24 left-6 md:left-12 right-6 md:right-12 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-fg" />
            <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Experience</span>
          </div>
        </div>

        {/* Sliding frames */}
        <motion.div className="flex h-full" style={{ x, width: `${reelFrames.length * 100}vw` }}>
          {reelFrames.map((f, i) => (
            <div key={f.title} style={{ width: '100vw' }} className="shrink-0 h-full flex items-center justify-center relative px-6 md:px-16 lg:px-24">
              <span className="hidden lg:block absolute right-12 bottom-16 font-display font-bold text-6xl leading-none text-fg-10 select-none pointer-events-none">
                0{i + 1}
              </span>
              <FrameContent f={f} i={i} n={reelFrames.length} progress={railProgress} />
            </div>
          ))}
        </motion.div>

        {/* Progress rail */}
        <div className="absolute bottom-10 left-6 md:left-12 right-6 md:right-12 flex items-center gap-4 z-10">
          <span className="font-mono text-xs text-fg-30 w-5">0{active + 1}</span>
          <div className="flex-1 h-px bg-fg-10 relative rounded-full overflow-hidden">
            <motion.div className="absolute inset-y-0 left-0 bg-fg" style={{ width: barWidth }} />
          </div>
          <span className="font-mono text-xs text-fg-30 w-5">0{reelFrames.length}</span>
          <div className="flex items-center gap-1.5 ml-2">
            {reelFrames.map((f, i) => (
              <button
                key={f.title}
                onClick={() => jumpTo(i)}
                aria-label={`Jump to ${f.title}`}
                className="p-1.5 -m-1.5 cursor-pointer"
              >
                <span className={`block rounded-full transition-all duration-500 ease-out ${active === i ? 'w-4 h-1.5 bg-fg' : 'w-1.5 h-1.5 bg-fg-25'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Intro arc graphic — a rising curve through one node per role, echoing
   "The Arc That Tells the Story" literally. Fills the empty space beside
   the intro text on desktop instead of leaving it blank. ─────────────── */
function bezierPoint(t, p0, c1, c2, p3) {
  const mt = 1 - t
  const x = mt ** 3 * p0.x + 3 * mt ** 2 * t * c1.x + 3 * mt * t ** 2 * c2.x + t ** 3 * p3.x
  const y = mt ** 3 * p0.y + 3 * mt ** 2 * t * c1.y + 3 * mt * t ** 2 * c2.y + t ** 3 * p3.y
  return { x, y }
}

const ARC_P0 = { x: 10, y: 90 }
const ARC_C1 = { x: 34, y: 97 }
const ARC_C2 = { x: 60, y: 45 }
const ARC_P3 = { x: 90, y: 6 }

// This particular curve bows hardest through its middle third, so equal steps
// of the raw bezier parameter t land unevenly on screen (the Dev Intern → Team
// Lead stretch is visibly longer than ETS → Dev Intern). A fine t-uniform LUT
// lets us convert "fraction of arc length" → t, so both the role nodes and the
// traveling pulse can be positioned/paced by actual on-curve distance instead.
const ARC_LUT = Array.from({ length: 200 }, (_, i) => bezierPoint(i / 199, ARC_P0, ARC_C1, ARC_C2, ARC_P3))
const ARC_CUM_LENGTHS = ARC_LUT.reduce((acc, p, i) => {
  if (i === 0) return [0]
  const prev = ARC_LUT[i - 1]
  acc.push(acc[i - 1] + Math.hypot(p.x - prev.x, p.y - prev.y))
  return acc
}, [])
const ARC_TOTAL_LENGTH = ARC_CUM_LENGTHS[ARC_CUM_LENGTHS.length - 1]

function tAtArcLengthFraction(fraction) {
  const target = fraction * ARC_TOTAL_LENGTH
  let i = 1
  while (i < ARC_CUM_LENGTHS.length - 1 && ARC_CUM_LENGTHS[i] < target) i++
  const lo = ARC_CUM_LENGTHS[i - 1]
  const hi = ARC_CUM_LENGTHS[i]
  const segT = hi === lo ? 0 : (target - lo) / (hi - lo)
  return ((i - 1) + segT) / (ARC_LUT.length - 1)
}

// Points sampled along the curve for the traveling pulse to glide through —
// evenly spaced by arc length (not by t) so the pulse moves at a constant,
// smooth pace instead of visibly speeding up through the steep middle span.
const ARC_SAMPLES = Array.from({ length: 41 }, (_, i) =>
  bezierPoint(tAtArcLengthFraction(i / 40), ARC_P0, ARC_C1, ARC_C2, ARC_P3)
)

// Faint drifting motes near the curve — purely ambient, echoes the dot-grid
// texture already used across the site so it reads as "more of the same
// language" rather than a bolted-on effect.
const ARC_MOTES = [
  { x: 24, y: 62, delay: 0 },
  { x: 46, y: 34, delay: 1.3 },
  { x: 70, y: 52, delay: 2.5 },
  { x: 82, y: 20, delay: 0.7 },
]

// Timing of the traveling pulse below (kept in lockstep with the <motion.circle>
// further down): it moves for PULSE_DURATION, rests for PULSE_REPEAT_DELAY, then
// loops. Each node computes the exact moment the pulse reaches it within that
// cycle, so its dot can "light up" in sync rather than just sitting static.
const PULSE_DURATION    = 3.0
const PULSE_REPEAT_DELAY = 1.3
const PULSE_CYCLE       = PULSE_DURATION + PULSE_REPEAT_DELAY
const PULSE_START_DELAY = 2.1
const HIT_BUMP          = 0.09

// Takes the node's fraction of arc length (not bezier t) — the traveling pulse
// below now moves at constant speed, so its time position maps linearly to
// arc-length fraction, which is what this needs to line up with.
function nodeHitTransition(arcLengthFraction) {
  // Clamped so before/after (hit ± HIT_BUMP) always stay strictly inside (0, 1) —
  // Framer Motion's `times` array must be non-decreasing across that whole range.
  const margin = HIT_BUMP + 0.01
  const raw    = (arcLengthFraction * PULSE_DURATION) / PULSE_CYCLE
  const hit    = Math.min(1 - margin, Math.max(margin, raw))
  const before = hit - HIT_BUMP
  const after  = hit + HIT_BUMP
  return { times: [0, before, hit, after, 1], duration: PULSE_CYCLE, delay: PULSE_START_DELAY }
}

function ArcGraphic({ inView }) {
  const uid = useId()
  const gradId = `arc-grad-${uid}`
  const glowId = `arc-glow-${uid}`
  const [activeIdx, setActiveIdx] = useState(null)
  const pathD = `M ${ARC_P0.x} ${ARC_P0.y} C ${ARC_C1.x} ${ARC_C1.y}, ${ARC_C2.x} ${ARC_C2.y}, ${ARC_P3.x} ${ARC_P3.y}`
  const nodes = useMemo(() => frames.map((f, i) => {
    const spacingFraction = frames.length > 1 ? i / (frames.length - 1) : 0
    const t = tAtArcLengthFraction(spacingFraction)
    return { ...f, ...bezierPoint(t, ARC_P0, ARC_C1, ARC_C2, ARC_P3), hit: nodeHitTransition(spacingFraction) }
  }), [])

  return (
    <div className="relative w-full h-60 sm:h-64 md:h-60 lg:h-80" aria-hidden="true">
      {/* Ambient glow — sits behind everything by DOM order alone, no z-index needed */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <motion.div
          className="w-32 h-32 sm:w-40 sm:h-40 lg:w-52 lg:h-52 rounded-full blur-3xl"
          style={{ background: 'var(--fg-05)' }}
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.92, 1.08, 0.92] }}
          transition={{ duration: 6, repeat: Infinity, ease: EASE_SMOOTH }}
        />
      </motion.div>

      <div aria-hidden="true">
        {ARC_MOTES.map((m, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-fg-25 pointer-events-none"
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
            animate={{ y: [0, -8, 0], opacity: [0.15, 0.55, 0.15] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: EASE_SMOOTH, delay: m.delay }}
          />
        ))}
      </div>

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          {/* Bolder toward the end — the line itself gets more confident as the arc
              climbs. Anchored to the curve's actual start/end points (userSpaceOnUse)
              rather than its bounding box, so the fade sweeps cleanly along the
              curve's own direction instead of the box's diagonal. */}
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1={ARC_P0.x} y1={ARC_P0.y} x2={ARC_P3.x} y2={ARC_P3.y}>
            <stop offset="0%" stopColor="var(--fg-15)" />
            <stop offset="100%" stopColor="var(--fg-70)" />
          </linearGradient>
          <filter id={glowId} x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          d={pathD}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.3, delay: 0.5, ease: EASE_SMOOTH }}
        />

        {/* A soft pulse of light that glides the length of the arc on loop,
            once the line itself has finished drawing in — gives the graphic
            a sense of continuous motion instead of sitting static. */}
        <motion.circle
          r="1.7"
          fill="var(--fg)"
          filter={`url(#${glowId})`}
          initial={{ opacity: 0 }}
          animate={inView ? {
            cx: ARC_SAMPLES.map(p => p.x),
            cy: ARC_SAMPLES.map(p => p.y),
            opacity: [0, 1, 1, 1, 0],
          } : {}}
          transition={{
            cx: { duration: PULSE_DURATION, repeat: Infinity, repeatDelay: PULSE_REPEAT_DELAY, ease: 'linear', delay: PULSE_START_DELAY },
            cy: { duration: PULSE_DURATION, repeat: Infinity, repeatDelay: PULSE_REPEAT_DELAY, ease: 'linear', delay: PULSE_START_DELAY },
            opacity: { duration: PULSE_DURATION, repeat: Infinity, repeatDelay: PULSE_REPEAT_DELAY, ease: 'linear', delay: PULSE_START_DELAY, times: [0, 0.06, 0.5, 0.94, 1] },
          }}
        />
      </svg>

      {nodes.map((n, i) => {
        const Icon = n.icon
        const current = n.badge === 'Current'
        const isFirst = i === 0
        const isLast = i === nodes.length - 1
        const tooltipShown = activeIdx === i
        return (
          <motion.div
            key={n.title}
            initial={{ opacity: 0, scale: 0.3, y: 10 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.75 + i * 0.18, ease: [0.34, 1.56, 0.64, 1] }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.94 }}
            onTap={() => setActiveIdx(cur => (cur === i ? null : i))}
            className="arc-node group absolute flex flex-col items-center gap-1.5 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            {/* Period tooltip — revealed on hover (desktop) or tap (touch) */}
            <div
              className={`pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-fg-15 px-2 py-1 text-[10px] font-mono text-fg-70 transition-opacity duration-200 ${
                isFirst ? 'left-0' : isLast ? 'right-0' : 'left-1/2 -translate-x-1/2'
              } ${tooltipShown ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
              style={{ background: 'var(--bg)' }}
            >
              {n.period}
            </div>

            <div className="relative w-8 h-8 sm:w-9 sm:h-9">
              {/* Ripple that fires exactly when the traveling pulse above reaches
                  this node — reads as the node "catching" the light as it arrives. */}
              <motion.span
                className={`absolute inset-0 rounded-full border ${current ? 'border-fg' : 'border-fg-50'} pointer-events-none`}
                initial={{ scale: 1, opacity: 0 }}
                animate={inView ? { scale: [1, 1, 1, 1.65, 1.65], opacity: [0, 0, 0.5, 0, 0] } : {}}
                transition={{ ...n.hit, repeat: Infinity, ease: EASE_SMOOTH }}
              />
              <motion.div
                animate={inView ? {
                  ...(current ? { y: [0, -2.5, 0] } : {}),
                  scale: [1, 1, 1.35, 1, 1],
                } : {}}
                transition={{
                  y:     current ? { duration: 2.4, repeat: Infinity, ease: EASE_SMOOTH, delay: 1.6 } : undefined,
                  scale: { ...n.hit, repeat: Infinity, ease: EASE_SMOOTH },
                }}
                className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border ${
                  current ? 'bg-fg border-fg' : 'border-fg-25'
                }`}
                style={!current ? { background: 'var(--bg)' } : undefined}
              >
                <Icon size={14} className={current ? 'text-bg' : 'text-fg-60'} />
              </motion.div>
            </div>

            <span className={`text-[10px] uppercase tracking-wider whitespace-nowrap ${current ? 'text-fg-70 font-semibold' : 'text-fg-35'}`}>
              {n.short}
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}

/* ── Mobile / reduced-motion fallback: interactive vertical switcher ──── */
function CompanyBlock({ comp, index, inView }) {
  const [active, setActive] = useState(0)
  const role   = comp.roles[active]
  const single = comp.roles.length === 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.0, delay: 0.3 + index * 0.25, ease: EASE_SMOOTH }}
      className="relative"
    >
      <span className="absolute -top-6 right-0 font-display font-bold text-5xl leading-none text-fg-10 select-none hidden md:block pointer-events-none">
        0{index + 1}
      </span>

      <div className="flex items-start gap-4 mb-6 relative">
        <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-fg-50 font-display font-bold text-sm shrink-0 border border-fg-20">
          {comp.company.slice(0, 2).toUpperCase()}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display font-bold text-xl text-fg">{comp.company}</h3>
            {comp.primary && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-fg-10 text-fg-70 border border-fg-20 uppercase tracking-wider">Primary</span>
            )}
          </div>
          <p className="text-fg-40 text-sm mt-0.5">{comp.companyDesc}</p>
          <p className="text-fg-30 text-xs mt-1">{comp.location}</p>
        </div>
      </div>

      {!single && (
        <div className="mb-6">
          <p className="text-fg-30 text-xs uppercase tracking-widest mb-3">Explore the role ↓</p>
          <div className="flex flex-wrap gap-2">
            {comp.roles.map((r, ri) => (
              <button
                key={r.title}
                onClick={() => setActive(ri)}
                className="relative px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
              >
                {active === ri && (
                  <motion.span
                    layoutId={`pill-${comp.id}`}
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className={`relative z-10 transition-colors ${active === ri ? 'text-bg' : 'text-fg-50 hover:text-fg'}`}>
                  {r.short}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="relative ml-6 pl-8">
        <div className="absolute left-0 top-3 bottom-3 w-px timeline-line" />
        <div
          className="absolute -left-[5px] top-4 w-3 h-3 rounded-full border-2 border-fg"
          style={{ background: 'var(--bg)' }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={role.title}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.6, ease: EASE_SMOOTH }}
            className="glass glass-hover rounded-2xl p-6 md:p-7 border border-fg-5"
          >
            <div className="flex items-start justify-between flex-wrap gap-3 mb-5">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 shrink-0">
                  <div className={`absolute -inset-1.5 rounded-2xl blur-md ${role.badge === 'Current' ? 'bg-fg-20' : 'bg-fg-10'}`} />
                  <div className="relative w-12 h-12 rounded-2xl bg-fg-05 border border-fg-10 flex items-center justify-center">
                    <role.cardIcon weight="duotone" size={22} className="text-fg" />
                  </div>
                </div>
                <div>
                  <h4 className="font-display font-semibold text-fg text-base mb-1.5">{role.title}</h4>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-fg-25 bg-fg-10 px-2.5 py-1 text-xs font-mono font-bold tracking-wide text-fg">
                    <Clock size={11} />
                    {role.period}
                  </span>
                </div>
              </div>
              <Badge label={role.badge} current={role.badge === 'Current'} />
            </div>

            <ul className="space-y-2.5 mb-6">
              {role.bullets.map((b, bi) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + bi * 0.08, duration: 0.4, ease: EASE_SMOOTH }}
                  className="flex items-start gap-2.5 text-sm text-fg-60"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-fg-40 shrink-0" />
                  <span className="leading-relaxed">{b}</span>
                </motion.li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {role.stats.map(s => (
                <div
                  key={s.label}
                  className={`group rounded-2xl border px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 ${
                    role.badge === 'Current' ? 'border-fg-20 bg-fg-10 hover:border-fg-30' : 'border-fg-10 bg-fg-05 hover:border-fg-20'
                  }`}
                >
                  <div className={`h-0.5 w-4 rounded-full mb-2 transition-all duration-300 group-hover:w-6 ${role.badge === 'Current' ? 'bg-fg-60' : 'bg-fg-30'}`} />
                  <p className="text-fg-30 text-[10px] uppercase tracking-wider">{s.label}</p>
                  <p className="font-display font-bold text-fg text-base mt-0.5 truncate">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-fg-5">
              <div className="w-1.5 h-1.5 rounded-full bg-fg-60" />
              <span className="text-xs font-medium text-fg-60">{role.impact}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function MobileStack({ inView }) {
  return (
    <div className="max-w-5xl mx-auto px-6 space-y-20">
      {companies.map((comp, ci) => (
        <CompanyBlock key={comp.id} comp={comp} index={ci} inView={inView} />
      ))}
    </div>
  )
}

export default function Experience() {
  const ref            = useRef(null)
  const inView         = useInView(ref, { once: true, margin: '-60px' })
  const isDesktop      = useIsDesktop()
  const reducedMotion  = useReducedMotion()
  const useReel        = isDesktop && !reducedMotion

  return (
    <section id="experience" ref={ref} className="relative">
      {/* Intro title card — normal scroll, sits above the reel/stack.
          Top padding is kept light since the page wrapper's pt-20 already
          clears the fixed navbar; extra top space here just reads as dead air. */}
      <div className="relative pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="absolute inset-0 dot-bg pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6">
          <div className="md:grid md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_400px] md:gap-10 md:items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.9, ease: EASE_SMOOTH }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-12 bg-fg" />
                <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Experience</span>
              </motion.div>

              <div className="overflow-hidden mb-4">
                <motion.h2
                  initial={{ y: '110%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 1.15, delay: 0.15, ease: EASE_SMOOTH }}
                  className="font-display font-bold text-4xl md:text-5xl text-fg leading-tight"
                >
                  The Arc That
                  <br />
                  <span className="gradient-text">Tells the Story</span>
                </motion.h2>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.85, delay: 0.3, ease: EASE_SMOOTH }}
                className="text-fg-50 text-base max-w-xl"
              >
                {useReel
                  ? 'Four roles, one accelerating scope. Keep scrolling — this part moves sideways.'
                  : 'Three roles, one accelerating scope. Switch between them to see how the work — and the responsibility — changed.'}
              </motion.p>
            </div>

            <div className="mt-10 md:mt-0">
              <ArcGraphic inView={inView} />
            </div>
          </div>
        </div>
      </div>

      {useReel ? <Reel /> : <MobileStack inView={inView} />}

      {/* Milestone banner */}
      <div className="relative py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.0, ease: EASE_SMOOTH }}
            className="rounded-2xl p-6 flex items-center gap-6 flex-wrap border border-fg-15"
            style={{ background: 'var(--fg-05)' }}
          >
            <div className="flex-1 min-w-[200px]">
              <p className="text-fg-30 text-xs uppercase tracking-widest mb-1">Key Milestone</p>
              <p className="font-display font-bold text-fg text-lg">Developer Intern → BDM in under 2 years</p>
              <p className="text-fg-50 text-sm mt-1">Promoted through merit while still in college — rare in any industry.</p>
            </div>
            <div className="flex items-center gap-2">
              {['Intern', 'Lead', 'BDM'].map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${i === 2 ? 'bg-fg text-bg' : 'glass text-fg-60'}`}>
                    {s}
                  </span>
                  {i < 2 && <div className="w-4 h-px bg-fg-25" />}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
