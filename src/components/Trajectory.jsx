import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Briefcase, Code, TrendingUp } from 'lucide-react'
import { EASE_SMOOTH } from '../lib/motion'

// Same icons/colors as the matching roles in Experience.jsx, for visual continuity.
const steps = [
  { date: 'Feb 2025', title: 'Developer Intern',   desc: 'R&D + full-stack on biomedical client projects', height: 128, icon: Briefcase,  color: '#a1a1aa' },
  { date: 'Aug 2025', title: 'Team Lead',           desc: 'Ran 3+ simultaneous dev projects',                height: 176, icon: Code,       color: '#71717a' },
  { date: 'May 2026', title: 'Business Dev. Manager', desc: 'Driving strategy across 3 verticals — current',  height: 232, icon: TrendingUp, color: '#52525b' },
]

/* Grows in as soon as the row itself scrolls into view (see StepsRow) —
   staggered per box, slow and smooth. */
function StepBox({ step, isLast, isInView, delay }) {
  const Icon = step.icon
  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0 }}
      animate={isInView ? { opacity: 1, scaleY: 1 } : {}}
      transition={{ duration: 1.1, delay, ease: EASE_SMOOTH }}
      style={{ transformOrigin: 'bottom' }}
      className="flex-1 flex flex-col justify-end"
    >
      <div
        className="border border-fg-15 p-4 md:p-5 flex flex-col justify-between gap-3"
        style={{ height: step.height, background: isLast ? 'var(--fg-05)' : 'transparent' }}
      >
        <div className="flex items-center justify-between">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${step.color}20` }}>
            <Icon size={14} style={{ color: step.color }} />
          </div>
          <span className="text-fg-30 text-xs font-mono">{step.date}</span>
        </div>
        <div>
          <p className="font-display font-bold text-fg text-sm md:text-base leading-snug">{step.title}</p>
          <p className="text-fg-40 text-xs mt-1 leading-relaxed">{step.desc}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <div className="h-px flex-1 bg-fg-15" />
        {!isLast && <ArrowUpRight size={12} className="text-fg-30 shrink-0" />}
      </div>
    </motion.div>
  )
}

function StepsRow() {
  // Its own trigger, not the section's — the boxes sit well below the label/
  // heading/paragraph, so tying them to the section's own top-of-viewport
  // check meant the whole staggered animation could finish off-screen before
  // a reader had scrolled far enough to actually see it play out.
  const rowRef = useRef(null)
  const rowInView = useInView(rowRef, { once: true, margin: '-100px' })

  return (
    <div ref={rowRef} className="flex items-end gap-4 md:gap-8">
      {steps.map((s, i) => (
        <StepBox key={s.title} step={s} isLast={i === steps.length - 1} isInView={rowInView} delay={0.1 + i * 0.28} />
      ))}
    </div>
  )
}

function ClimbQuote() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.blockquote
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.15, ease: EASE_SMOOTH }}
      className="mt-16 pl-5 border-l-2 border-fg-20 max-w-2xl"
    >
      <p className="text-fg-55 text-lg md:text-xl font-hero leading-relaxed">
        Two years isn't a shortcut. It's what happens when you stop
        waiting for the "right time" to begin.
      </p>
    </motion.blockquote>
  )
}

export default function Trajectory() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="trajectory" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--fg-20)] to-transparent" />
      <div className="absolute inset-0 dot-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE_SMOOTH }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-fg" />
          <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Trajectory</span>
        </motion.div>

        <div className="overflow-hidden mb-6">
          <motion.h2
            initial={{ y: '110%' }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 1.15, delay: 0.15, ease: EASE_SMOOTH }}
            className="font-display font-bold text-4xl md:text-5xl text-fg leading-tight"
          >
            Two Years.
            <br />
            <span className="gradient-text">Not Ten.</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.3, ease: EASE_SMOOTH }}
          className="text-fg-50 text-base md:text-lg max-w-xl mb-16"
        >
          Most people climb from intern to business lead over the better part of a decade.
          This climb took two years — while still in college.
        </motion.p>

        {/* Ascending steps — grow in one by one as they scroll into view */}
        <StepsRow />

        <ClimbQuote />
      </div>
    </section>
  )
}
