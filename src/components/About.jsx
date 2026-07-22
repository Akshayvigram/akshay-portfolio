import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Code2, TrendingUp, Lightbulb, GraduationCap } from 'lucide-react'
import { EASE_SMOOTH } from '../lib/motion'

const milestones = [
  { year: '2025', label: 'First Line of Code at Azhizen',      color: 'var(--fg-35)' },
  { year: '2025', label: 'Led 3+ simultaneous dev projects',   color: 'var(--fg-50)' },
  { year: '2025', label: 'GFG Technical Lead',                  color: 'var(--fg-65)' },
  { year: '2026', label: 'Promoted to BDM at Azhizen',          color: 'var(--fg-80)' },
]

const identities = [
  {
    key:     'builder',
    label:   'Builder',
    icon:    Code2,
    tagline: 'The Developer',
    body:    'Joined Azhizen as a Developer Intern in Feb 2025, building full-stack tools for biomedical clients. A few months in, I was running a team across three projects at once — sprint planning, code reviews, and fixing the bugs nobody else wanted to touch.',
    stat:    { value: '3+', label: 'projects run at once' },
  },
  {
    key:     'leader',
    label:   'Leader',
    icon:    TrendingUp,
    tagline: 'The Operator',
    body:    'By May 2026 I was Business Development Manager — still mid-degree. I handle client outreach, proposals, and strategy across Azhizen’s three verticals: Solutions, Academy, and Media.',
    stat:    { value: '3', label: 'verticals, one strategy' },
  },
  {
    key:     'entrepreneur',
    label:   'Entrepreneur',
    icon:    Lightbulb,
    tagline: 'Still just an enthusiast',
    body:    'I read more about how businesses get built than how code gets shipped. Sales calls and sprint planning are where I actually practice it — spotting a gap, pricing it, pitching it. No startup yet, but the itch is there.',
    stat:    { value: '2 roles', label: 'dev + business, on purpose' },
  },
]

// At rest all four sit exactly on top of each other (mentoring.jpg frontmost) so the
// card reads as one photo. On hover each gets its own grid cell — framer-motion's
// `layout` prop FLIP-animates the resize/reposition automatically, so the single photo
// smoothly splits into four distinct, non-overlapping tiles instead of fanning/rotating.
const mentorPhotos = ['/mentoring.jpg', '/mentoring-3.jpg', '/mentoring-5.jpg', '/mentoring-6.jpg']

export default function About() {
  const ref      = useRef(null)
  const inView   = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState('builder')
  const current  = identities.find(i => i.key === active)
  const [mentorOpen, setMentorOpen] = useState(false)

  return (
    <section id="about" ref={ref} className="relative pt-12 pb-28">
      {/* Subtle bg glow — clipped to its own wrapper so this doesn't create an
          overflow-hidden ancestor, which would silently break position:sticky below */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px]"
          style={{ background: 'radial-gradient(ellipse, var(--fg-05) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start lg:items-stretch">

          {/* Left: heading + photo + milestones, stacked as ONE sticky unit. Two independently-
              sticky elements at different heights always release from their pin at different
              scroll points and drift past each other — stacking them in a single sticky wrapper
              means they move together with a fixed gap, so there's nothing left to cross. */}
          <div className="relative">
            <div className="lg:sticky lg:top-[88px]">
              {/* Section label — fades in place, no x-slide like other sections' kickers. This one
                  sits inside the sticky column, whose top offset (88px) matches its natural
                  resting position so it locks in place from the very first scroll pixel with no
                  snap; pairing any vertical motion with a horizontal slide that eases over ~1s
                  would read as two competing motions (a wobble) rather than one. */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.9, ease: EASE_SMOOTH }}
                className="flex items-center gap-3 mb-16"
              >
                <div className="h-px w-12 bg-fg" />
                <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">About</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1.1, ease: EASE_SMOOTH }}
                className="relative max-w-[360px]"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-[360px] -rotate-1">
                  <img src="/akshay.jpeg" alt="Akshay Vigram" className="w-full h-full object-cover" style={{ objectPosition: '50% 12%' }} />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.55) 100%)' }} />
                  <div className="absolute top-0 right-0 w-16 h-16" style={{ background: 'linear-gradient(225deg, var(--fg-20), transparent)' }} />
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border border-fg-20 max-w-[360px] -rotate-1" />

                {/* Floating stat chip — overlaps the frame for a layered, non-flat look */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.9, ease: EASE_SMOOTH }}
                  className="absolute -top-4 -left-4 glass rounded-xl px-4 py-2.5 border border-fg-15"
                >
                  <p className="font-display font-bold text-fg text-sm leading-none">Class of 2027</p>
                  <p className="text-fg-35 text-[10px] mt-1 tracking-wide">BDM &amp; Dev @ Azhizen</p>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Right: narrative */}
          <div className="flex flex-col gap-8">
            {/* Invisible spacer — same markup/classes as the kicker now living in the left
                column, so this column's natural height grows by the exact same amount the
                kicker used to add when it sat above the grid. Keeps section height (and page
                height parity with Experience/Contact/etc.) unchanged. */}
            <div aria-hidden="true" className="hidden lg:flex invisible items-center gap-3 mb-16">
              <div className="h-px w-12 bg-fg" />
              <span className="text-sm font-medium tracking-widest uppercase">About</span>
            </div>

            {/* Heading reveal — overflow hidden slide-up */}
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '110%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.2, ease: EASE_SMOOTH }}
                className="font-display font-bold text-4xl md:text-5xl leading-tight"
              >
                Same person.
                <br />
                <span className="gradient-text">Different hats.</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.0, delay: 0.35, ease: EASE_SMOOTH }}
              className="text-fg-60 font-body leading-relaxed text-[15px]"
            >
              I code, I close deals, and somewhere in between I mentor a few juniors.
              It started as a dev internship in Feb 2025 and turned into running business
              development for the same company — still mid-degree. Tap a tab to see which
              side is talking.
            </motion.p>

            {/* Timeline milestones */}
            <div className="space-y-3">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.75, delay: 0.5 + i * 0.15, ease: EASE_SMOOTH }}
                  className="flex items-center gap-3 group"
                >
                  <span className="text-xs font-mono w-10 text-fg-25 shrink-0">{m.year}</span>
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: m.color }} />
                  <span className="text-sm text-fg-60 group-hover:text-fg-80 transition-colors">{m.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Identity switcher — segmented control with a sliding active pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.5, ease: EASE_SMOOTH }}
            >
              <div className="inline-flex gap-1 p-1 rounded-full glass border border-fg-10">
                {identities.map(id => {
                  const Icon = id.icon
                  const isActive = active === id.key
                  return (
                    <button
                      key={id.key}
                      onClick={() => setActive(id.key)}
                      className="relative px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1.5 transition-colors"
                      style={{ color: isActive ? 'var(--bg)' : 'var(--fg-60)' }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="identity-pill"
                          className="absolute inset-0 rounded-full bg-fg"
                          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                        />
                      )}
                      <Icon size={14} className="relative z-10" />
                      <span className="relative z-10">{id.label}</span>
                    </button>
                  )
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                  className="mt-5 rounded-2xl p-6 border border-fg-10"
                  style={{ background: 'var(--fg-05)' }}
                >
                  <p className="text-fg-30 text-xs uppercase tracking-widest mb-2">{current.tagline}</p>
                  <p className="text-fg-65 text-sm leading-relaxed mb-5">{current.body}</p>
                  <div className="flex items-baseline gap-2 pt-4 border-t border-fg-10">
                    <span className="font-display font-bold text-2xl text-fg">{current.stat.value}</span>
                    <span className="text-fg-40 text-xs">{current.stat.label}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Mentorship highlight — the "trains students" differentiator, always visible */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.85, ease: EASE_SMOOTH }}
              className="glass glass-hover rounded-2xl p-3 flex items-center gap-4 border border-fg-5"
              onMouseEnter={() => setMentorOpen(true)}
              onMouseLeave={() => setMentorOpen(false)}
            >
              <div className="w-28 h-32 shrink-0 relative rounded-xl overflow-hidden grid grid-cols-2 grid-rows-2 gap-[2px]">
                {mentorPhotos.map((src, i) => (
                  <motion.div
                    key={src}
                    layout
                    transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                    style={
                      mentorOpen
                        ? { gridColumn: (i % 2) + 1, gridRow: Math.floor(i / 2) + 1, zIndex: 1 }
                        : { gridColumn: '1 / span 2', gridRow: '1 / span 2', zIndex: mentorPhotos.length - i }
                    }
                    className="overflow-hidden"
                  >
                    <img
                      src={src}
                      alt="Mentoring interns at Azhizen"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: '32% 22%' }}
                    />
                  </motion.div>
                ))}
                <div className="absolute top-1 left-1 w-6 h-6 rounded-lg bg-fg-90 flex items-center justify-center pointer-events-none z-10">
                  <GraduationCap size={12} style={{ color: 'var(--bg)' }} />
                </div>
              </div>
              <div>
                <p className="font-display font-semibold text-fg text-sm mb-1">Also mentoring the next batch</p>
                <p className="text-fg-45 text-xs leading-relaxed">
                  I train interns and freshers on Azhizen's actual codebases — the same ropes
                  I was shown when I started, now teaching them myself.
                </p>
              </div>
            </motion.div>

            {/* College badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 1.0, ease: EASE_SMOOTH }}
              className="flex items-center gap-3 glass rounded-full px-4 py-2.5 self-start"
            >
              <div className="w-7 h-7 rounded-full bg-fg-10 flex items-center justify-center text-fg font-display font-bold text-xs">KSR</div>
              <div>
                <p className="text-fg-70 text-xs font-medium">B.Tech Information Technology</p>
                <p className="text-fg-30 text-[11px]">KSRCET, Tiruchengode · 2023–2027 · CGPA 8.0</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
