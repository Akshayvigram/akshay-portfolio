import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { TrendingUp, MessageSquare, FileText, Users, Target, BarChart2, Code2, Globe, Server, Database, GitBranch, Cpu, ArrowRight } from 'lucide-react'
import { EASE_SMOOTH } from '../lib/motion'

/* Mouse-tracking 3D tilt + a cursor-following spotlight glow + corner-tick
   accents (same bracket motif as the hero Portrait) — elevates the two
   otherwise-flat panels without touching the monochrome palette. */
function TiltPanel({ children }) {
  const ref = useRef(null)
  const glowRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-150, 150], [4, -4]), { stiffness: 220, damping: 25 })
  const rotateY = useSpring(useTransform(x, [-150, 150], [-4, 4]), { stiffness: 220, damping: 25 })

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    x.set(px - rect.width / 2)
    y.set(py - rect.height / 2)
    if (glowRef.current) {
      glowRef.current.style.setProperty('--mx', `${px}px`)
      glowRef.current.style.setProperty('--my', `${py}px`)
    }
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 900 }}
      className="relative group"
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), var(--fg-10), transparent 45%)' }}
      />
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-fg-25 pointer-events-none transition-colors duration-300 group-hover:border-fg-50" />
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-fg-25 pointer-events-none transition-colors duration-300 group-hover:border-fg-50" />
      {children}
    </motion.div>
  )
}

const businessSkills = [
  { name: 'Sales & Business Development',  icon: TrendingUp,   tier: 'Expert',     color: '#3f3f46' },
  { name: 'Client Communication & Handling',icon: MessageSquare,tier: 'Expert',     color: '#52525b' },
  { name: 'Proposals & Quotation Writing', icon: FileText,     tier: 'Advanced',   color: '#71717a' },
  { name: 'Team Leadership & Mentoring',   icon: Users,        tier: 'Advanced',   color: '#3f3f46' },
  { name: 'Strategic Planning',            icon: Target,       tier: 'Proficient', color: '#52525b' },
  { name: 'Sprint Planning & Project Mgmt',icon: BarChart2,    tier: 'Advanced',   color: '#71717a' },
]
const techSkills = [
  { name: 'React & Vite (Frontend)', icon: Globe,    tier: 'Expert',     color: '#71717a' },
  { name: 'JavaScript & HTML/CSS',   icon: Code2,    tier: 'Expert',     color: '#3f3f46' },
  { name: 'Tailwind CSS',            icon: Code2,    tier: 'Advanced',   color: '#52525b' },
  { name: 'Python & Node.js',        icon: Server,   tier: 'Proficient', color: '#71717a' },
  { name: 'MySQL & MongoDB',         icon: Database, tier: 'Proficient', color: '#3f3f46' },
  { name: 'Git & GitHub',            icon: GitBranch,tier: 'Advanced',   color: '#52525b' },
]
function SkillBar({ skill, inView, delay, dir }) {
  const Icon = skill.icon
  return (
    <motion.div
      initial={{ opacity: 0, x: dir === 'left' ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: EASE_SMOOTH }}
      whileHover={{ x: 4 }}
      className="flex items-center justify-between gap-3 -mx-2 px-2 py-1 rounded-lg transition-colors hover:bg-fg-05"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: `${skill.color}20` }}>
          <Icon size={12} style={{ color: skill.color }} />
        </div>
        <span className="text-sm font-medium text-fg-70">{skill.name}</span>
      </div>
      <span
        className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider shrink-0"
        style={{ background: `${skill.color}18`, color: skill.color, border: `1px solid ${skill.color}30` }}
      >
        {skill.tier}
      </span>
    </motion.div>
  )
}

function SkillCards() {
  // Own trigger, not the section's — the cards sit well below the eyebrow
  // and two-line heading, so tying them to the section's own top-of-viewport
  // check meant the animation could finish off-screen before a reader had
  // scrolled far enough to actually see the cards arrive.
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-100px' })

  return (
    <div ref={gridRef} className="grid lg:grid-cols-2 gap-8 mb-16">
      {/* Business */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={gridInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1.0, delay: 0.1, ease: EASE_SMOOTH }}
      >
        <TiltPanel>
          <div className="glass rounded-2xl overflow-hidden border border-fg-15">
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--fg-30), var(--fg-60), var(--fg-30))' }} />
            <div className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-fg-10 flex items-center justify-center">
                  <TrendingUp size={18} className="text-fg-70" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-fg text-lg">Business</h3>
                  <p className="text-fg-35 text-xs">For clients & recruiters</p>
                </div>
                <div className="ml-auto w-2 h-2 rounded-full bg-fg animate-pulse" />
              </div>
              <div className="space-y-3.5">
                {businessSkills.map((s, i) => <SkillBar key={s.name} skill={s} inView={gridInView} delay={0.3 + i * 0.1} dir="left" />)}
              </div>
            </div>
          </div>
        </TiltPanel>
      </motion.div>

      {/* Technical */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={gridInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1.0, delay: 0.2, ease: EASE_SMOOTH }}
      >
        <TiltPanel>
          <div className="glass rounded-2xl overflow-hidden border border-fg-15">
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--fg-30), var(--fg-60), var(--fg-30))' }} />
            <div className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-fg-10 flex items-center justify-center">
                  <Cpu size={18} className="text-fg-70" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-fg text-lg">Technical</h3>
                  <p className="text-fg-35 text-xs">For engineers & teams</p>
                </div>
                <div className="ml-auto w-2 h-2 rounded-full bg-fg animate-pulse" />
              </div>
              <div className="space-y-3.5">
                {techSkills.map((s, i) => <SkillBar key={s.name} skill={s} inView={gridInView} delay={0.45 + i * 0.1} dir="right" />)}
              </div>
            </div>
          </div>
        </TiltPanel>
      </motion.div>
    </div>
  )
}

function SkillsCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: EASE_SMOOTH }}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-fg-10"
    >
      <p className="text-fg-45 text-sm md:text-base max-w-md">
        Where these two overlap is where I do my best work — building the thing, then closing the deal for it.
      </p>
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg-70 hover:text-fg transition-colors shrink-0 group"
      >
        See it in action
        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </motion.div>
  )
}

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="skills" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--fg-20)] to-transparent" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, var(--fg-05) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE_SMOOTH }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-fg" />
          <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Skills</span>
        </motion.div>

        <div className="overflow-hidden mb-16">
          <motion.h2
            initial={{ y: '110%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.15, delay: 0.15, ease: EASE_SMOOTH }}
            className="font-display font-bold text-4xl md:text-5xl text-fg leading-tight"
          >
            Two Toolkits.
            <br />
            <span className="shimmer-text">One Person.</span>
          </motion.h2>
        </div>

        <SkillCards />

        <SkillsCTA />
      </div>
    </section>
  )
}
