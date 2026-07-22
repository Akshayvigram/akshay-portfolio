import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { Briefcase, Code, TrendingUp, Coffee, ArrowDown, Clock } from 'lucide-react'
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
        title:  'Business Development Manager',
        short:  'BDM · Now',
        period: 'May 2026 – Present',
        icon:   TrendingUp,
        badge:  'Current',
        bullets: [
          'Driving client acquisition and college partnership outreach across Tamil Nadu',
          'Handling proposals, quotations, and end-to-end client communication from cold outreach to deal closure',
          'Leading business strategy across Azhizen Solutions, Academy, and Media verticals',
        ],
        stats: [
          { label: 'Verticals',   value: '3' },
          { label: 'Scope',       value: 'Statewide' },
          { label: 'Deal Cycle',  value: 'Full-cycle' },
        ],
        impact: 'Client acquisition & strategy lead',
      },
      {
        title:  'Team Lead & Developer',
        short:  'Team Lead',
        period: 'Aug 2025 – Apr 2026',
        icon:   Code,
        badge:  'Leadership',
        bullets: [
          'Led development team across 3+ simultaneous biomedical and software projects',
          'Handled sprint planning, code reviews, and mentoring of junior developers and interns',
          'Bridged technical execution with stakeholder communication and delivery timelines',
        ],
        stats: [
          { label: 'Projects',  value: '3+' },
          { label: 'Domain',    value: 'Biomedical' },
          { label: 'Function',  value: 'Lead + Mentor' },
        ],
        impact: '3+ projects, parallel delivery',
      },
      {
        title:  'Developer Intern',
        short:  'Dev Intern',
        period: 'Feb 2025 – Jul 2025',
        icon:   Briefcase,
        badge:  'Foundation',
        bullets: [
          'Contributed to R&D and full-stack development for biomedical device applications',
          'Optimized software modules improving system efficiency across client projects',
          'Gained hands-on experience with production-grade codebases from day one',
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
        title:  'Java Fundamentals Intern',
        short:  'Internship',
        period: '15 Days',
        icon:   Coffee,
        badge:  'Internship',
        bullets: [
          'Learned core Java, OOP, Collections, Exception Handling, and File I/O',
          'Built a Smart CGPA Calculator as a capstone project using Java fundamentals',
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

// Chronological ascending (oldest → newest) so the reel builds toward the
// current role as its climax, mirroring the actual career arc.
const frames = [
  { ...companies[1].roles[0], company: companies[1].company },
  ...companies[0].roles.slice().reverse().map(r => ({ ...r, company: companies[0].company })),
]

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
  const Icon = f.icon
  const center = n > 1 ? i / (n - 1) : 0
  const half   = n > 1 ? 1 / (n - 1) : 1
  const opacity = useTransform(progress, [center - half, center, center + half], [0.25, 1, 0.25])
  const scale   = useTransform(progress, [center - half, center, center + half], [0.92, 1, 0.92])
  const y       = useTransform(progress, [center - half, center, center + half], [18, 0, 18])

  return (
    <motion.div style={{ opacity, scale, y }} className="max-w-3xl w-full relative">
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="w-10 h-10 rounded-xl bg-fg-10 flex items-center justify-center shrink-0">
          <Icon size={16} className="text-fg-70" />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-fg-20 bg-fg-10 px-2.5 py-1 text-xs font-mono font-semibold text-fg-80">
            <Clock size={11} />
            {f.period}
          </span>
          <span className="text-fg-45 text-xs uppercase tracking-widest">{f.company}</span>
        </div>
        <Badge label={f.badge} current={f.badge === 'Current'} />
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
          <div key={s.label} className="rounded-xl border border-fg-10 bg-fg-05 px-3 py-2.5">
            <p className="text-fg-30 text-[10px] uppercase tracking-wider">{s.label}</p>
            <p className="font-display font-bold text-fg text-sm mt-0.5 truncate">{s.value}</p>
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
  const x = useTransform(smoothProgress, [0, 1], ['0vw', `-${(frames.length - 1) * 100}vw`])
  const barWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%'])
  const hintOpacity = useTransform(smoothProgress, [0, 0.06], [1, 0])

  useMotionValueEvent(smoothProgress, 'change', v => {
    setActive(Math.min(frames.length - 1, Math.max(0, Math.round(v * (frames.length - 1)))))
  })

  const jumpTo = (i) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollRange = el.offsetHeight - window.innerHeight
    const targetProgress = i / (frames.length - 1)
    window.scrollTo({ top: containerTop + targetProgress * scrollRange, behavior: 'smooth' })
  }

  return (
    <div ref={containerRef} style={{ height: `${frames.length * 130}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 dot-bg pointer-events-none" />

        {/* Persistent chrome — offset below the fixed navbar (~65px) */}
        <div className="absolute top-24 left-6 md:left-12 right-6 md:right-12 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-fg" />
            <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Experience</span>
          </div>
          <motion.div style={{ opacity: hintOpacity }} className="hidden md:flex items-center gap-2 text-fg-30 text-xs uppercase tracking-widest">
            <span>Scroll to explore</span>
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: EASE_SMOOTH }}>
              <ArrowDown size={13} />
            </motion.span>
          </motion.div>
        </div>

        {/* Sliding frames */}
        <motion.div className="flex h-full" style={{ x, width: `${frames.length * 100}vw` }}>
          {frames.map((f, i) => (
            <div key={f.title} style={{ width: '100vw' }} className="shrink-0 h-full flex items-center justify-center relative px-6 md:px-16 lg:px-24">
              <span className="hidden lg:block absolute right-12 bottom-16 font-display font-bold text-6xl leading-none text-fg-10 select-none pointer-events-none">
                0{i + 1}
              </span>
              <FrameContent f={f} i={i} n={frames.length} progress={smoothProgress} />
            </div>
          ))}
        </motion.div>

        {/* Progress rail */}
        <div className="absolute bottom-10 left-6 md:left-12 right-6 md:right-12 flex items-center gap-4 z-10">
          <span className="font-mono text-xs text-fg-30 w-5">0{active + 1}</span>
          <div className="flex-1 h-px bg-fg-10 relative rounded-full overflow-hidden">
            <motion.div className="absolute inset-y-0 left-0 bg-fg" style={{ width: barWidth }} />
          </div>
          <span className="font-mono text-xs text-fg-30 w-5">0{frames.length}</span>
          <div className="flex items-center gap-1.5 ml-2">
            {frames.map((f, i) => (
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

/* ── Mobile / reduced-motion fallback: interactive vertical switcher ──── */
function CompanyBlock({ comp, index, inView }) {
  const [active, setActive] = useState(0)
  const role   = comp.roles[active]
  const Icon   = role.icon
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
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-fg-10 shrink-0">
                  <Icon size={15} className="text-fg-70" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-fg text-base mb-1">{role.title}</h4>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-fg-20 bg-fg-10 px-2 py-0.5 text-[11px] font-mono font-semibold text-fg-80">
                    <Clock size={10} />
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
                <div key={s.label} className="rounded-xl border border-fg-10 bg-fg-05 px-3 py-2.5">
                  <p className="text-fg-30 text-[10px] uppercase tracking-wider">{s.label}</p>
                  <p className="font-display font-bold text-fg text-sm mt-0.5 truncate">{s.value}</p>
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
      {/* Intro title card — normal scroll, sits above the reel/stack */}
      <div className="relative py-20 md:py-28">
        <div className="absolute inset-0 dot-bg pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6">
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
