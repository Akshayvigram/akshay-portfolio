import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Terminal, GitBranch, Users, Award, BookOpen, Mic } from 'lucide-react'
import { EASE_SMOOTH } from '../lib/motion'

const responsibilities = [
  { icon: Terminal,  text: 'Organized technical workshops, hackathons, and coding sessions for the student community' },
  { icon: GitBranch, text: 'Led open-source contribution drives and collaborative coding initiatives at KSRCET' },
  { icon: Users,     text: 'Mentored junior students in competitive programming, web development, and career readiness' },
  { icon: Mic,       text: 'Represented the chapter at inter-collegiate tech events and knowledge-sharing forums' },
]

const interests = ['MNC BDM Roles', 'Product Management', 'Business Analysis', 'Startups', 'SDE Roles']

/* Slow easeOut count-up — runs once, only after the number scrolls into view. */
function useCountUp(target, active, duration = 1900) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf
    let startTime
    const tick = (ts) => {
      if (startTime === undefined) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

function StatNumber({ value, suffix = '+', active, duration, className }) {
  const n = useCountUp(value, active, duration)
  return <span className={className}>{n.toLocaleString()}{suffix}</span>
}

/* Shared blur-in reveal — slower and heavier than a plain fade, so the
   section feels deliberate rather than snappy. */
const blurIn = (delay = 0) => ({
  initial:    { opacity: 0, y: 26, filter: 'blur(10px)' },
  whileInView:{ opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport:   { once: true, margin: '-80px' },
  transition: { duration: 1.3, delay, ease: EASE_SMOOTH },
})

export default function Leadership() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  // Subtle continuous parallax on the spotlight card as the section scrolls by.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <section id="leadership" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--fg-20)] to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.0, ease: EASE_SMOOTH }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-fg" />
          <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Leadership</span>
        </motion.div>

        <div className="overflow-hidden mb-4">
          <motion.h2
            initial={{ y: '110%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.25, delay: 0.2, ease: EASE_SMOOTH }}
            className="font-display font-bold text-4xl md:text-5xl text-fg leading-tight"
          >
            Beyond the
            <span className="gradient-text-warm"> Desk</span>
          </motion.h2>
        </div>

        <motion.p {...blurIn(0.35)} className="text-fg-50 text-base max-w-xl mb-16">
          One role pays the bills. This one built a community — 200+ students deep, still growing.
        </motion.p>

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Main GFG card */}
          <motion.div
            style={{ y: parallaxY }}
            initial={{ opacity: 0, x: -48, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.5, delay: 0.15, ease: EASE_SMOOTH }}
            className="lg:col-span-3"
          >
            <div className="h-full rounded-2xl overflow-hidden relative"
              style={{ background: 'var(--fg-05)', border: '1px solid var(--fg-15)' }}>
              <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--fg-30), var(--fg-60), var(--fg-30))' }} />
              <div className="p-8">
                <div className="flex items-start gap-4 mb-8">
                  {/* Avatar with a slow-rotating ambient ring — signals "active role" */}
                  <div className="relative w-14 h-14 shrink-0">
                    <div
                      className="absolute -inset-1.5 rounded-2xl spin-slow"
                      style={{ background: 'conic-gradient(var(--fg-40), transparent 30%, transparent 70%, var(--fg-40))' }}
                    />
                    <div className="absolute inset-[3px] rounded-[14px]" style={{ background: 'var(--bg)' }} />
                    <div className="relative w-full h-full rounded-2xl flex items-center justify-center font-display font-bold text-sm border"
                      style={{ background: 'var(--fg-10)', borderColor: 'var(--fg-25)', color: 'var(--fg)' }}>
                      GFG
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display font-bold text-xl text-fg">Technical Lead</h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-fg-10 text-fg-70 border border-fg-20 uppercase tracking-wider">Active Role</span>
                    </div>
                    <p className="font-medium mt-0.5 text-fg-60">GeeksforGeeks Student Chapter</p>
                    <p className="text-fg-35 text-sm">KSRCET · 2024–2025</p>
                  </div>
                </div>

                <motion.p {...blurIn(0.3)} className="text-fg-60 text-sm leading-relaxed mb-8">
                  As Technical Lead of the GFG Student Chapter at KSRCET, I drove the chapter's
                  technical direction — organizing learning events, mentoring peers, and building
                  a culture of continuous skill development for 200+ students.
                </motion.p>

                {/* Inline stat strip */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="rounded-xl border border-fg-10 bg-fg-05 px-4 py-3">
                    <p className="font-display font-bold text-2xl text-fg stat-number">
                      <StatNumber value={200} active={inView} duration={2000} />
                    </p>
                    <p className="text-fg-35 text-xs mt-1 uppercase tracking-wider">Students reached</p>
                  </div>
                  <div className="rounded-xl border border-fg-10 bg-fg-05 px-4 py-3">
                    <p className="font-display font-bold text-2xl text-fg stat-number">
                      <StatNumber value={responsibilities.length} suffix="" active={inView} duration={1200} />
                    </p>
                    <p className="text-fg-35 text-xs mt-1 uppercase tracking-wider">Ongoing initiatives</p>
                  </div>
                </div>

                <div className="relative space-y-5 pl-1">
                  {responsibilities.map((r, i) => {
                    const Icon = r.icon
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -22, filter: 'blur(8px)' }}
                        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 1.15, delay: 0.15 + i * 0.22, ease: EASE_SMOOTH }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-7 h-7 rounded-lg bg-fg-10 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon size={13} className="text-fg-60" />
                        </div>
                        <p className="text-fg-55 text-sm leading-relaxed">{r.text}</p>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Side cards */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, x: 48, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.4, delay: 0.3, ease: EASE_SMOOTH }}
              className="glass glass-hover rounded-2xl p-6 flex-1"
            >
              <div className="w-10 h-10 rounded-xl bg-fg-10 flex items-center justify-center mb-4">
                <Award size={18} className="text-fg-70" />
              </div>
              <p className="text-fg-30 text-xs uppercase tracking-widest mb-1">Recognition</p>
              <p className="font-display font-bold text-4xl text-fg stat-number mb-2">
                <StatNumber value={3000} active={inView} duration={2200} />
              </p>
              <p className="text-fg-45 text-sm leading-relaxed">
                LinkedIn impressions on the BDM promotion announcement — a strong personal
                brand signal for a pre-final year student.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 48, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.4, delay: 0.5, ease: EASE_SMOOTH }}
              className="glass glass-hover rounded-2xl p-6 flex-1"
            >
              <div className="w-10 h-10 rounded-xl bg-fg-10 flex items-center justify-center mb-4">
                <BookOpen size={18} className="text-fg-70" />
              </div>
              <h4 className="font-display font-semibold text-fg mb-2">Philosophy</h4>
              <p className="font-hero text-fg-55 text-base leading-relaxed">
                "Leadership isn't a title — it's what you do when no one is watching.
                I've led by building, shipping, and teaching."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 48, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.4, delay: 0.7, ease: EASE_SMOOTH }}
              className="glass rounded-2xl p-6"
              style={{ background: 'var(--fg-05)' }}
            >
              <p className="text-fg-30 text-xs uppercase tracking-widest mb-3">Currently interested in</p>
              <div className="flex flex-wrap gap-2">
                {interests.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, delay: 0.85 + i * 0.12, ease: EASE_SMOOTH }}
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ background: 'var(--fg-10)', color: 'var(--fg-70)', border: '1px solid var(--fg-20)' }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
