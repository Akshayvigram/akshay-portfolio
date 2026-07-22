import { useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Github, Zap, PieChart, Brain, Monitor, Bot, Cloud, BarChart2 } from 'lucide-react'
import { EASE_SMOOTH } from '../lib/motion'

export const featured = [
  {
    id: 'vinathaal',
    title: 'Vinathaal',
    subtitle: 'AI-Powered Question Paper Generator',
    tagline: 'Deployed & live. Used by college faculty.',
    image: '/vinathaal.jpg',
    imageRatio: '1351 / 520',
    icon: Brain,
    color: '#3f3f46',
    problem: 'College faculty spend hours manually creating question papers — sourcing questions, balancing difficulty, and aligning with Bloom\'s Taxonomy. It\'s repetitive, time-consuming, and inconsistent.',
    approach: 'Built a full-stack AI SaaS platform where faculty input topics and configuration, and the system auto-generates structured question papers with Gemini API and a custom backend pipeline.',
    outcome: '80% reduction in question paper creation time. Supports multiple templates, department management, institution branding, credit management, and AI answer key generation.',
    tech: ['Python', 'React', 'Vite', 'MySQL', 'Gemini AI', 'REST API', 'Full-Stack'],
    metrics: [
      { label: '80%', desc: 'Time saved' },
      { label: 'Live', desc: 'Deployed' },
      { label: 'SaaS', desc: 'Multi-tenant' },
    ],
    links: { github: 'https://github.com/Akshayvigram' },
  },
  {
    id: 'splitmate',
    title: 'SplitMate',
    subtitle: 'Smart Expense Splitting Application',
    tagline: 'Zero-friction UX for everyday money management.',
    image: '/splitmate.jpg',
    imageRatio: '1347 / 566',
    icon: PieChart,
    color: '#52525b',
    problem: 'Group expense tracking between friends, roommates, and teams is painful. Existing apps are overcomplicated or require all members to sign up.',
    approach: 'Built a lightweight React app with custom split logic supporting equal splits, percentage-based allocation, and custom amounts. Real-time balance settlement tracking with mobile-first design.',
    outcome: 'Zero-friction UX with intuitive UI, full mobile responsiveness, and instant balance calculations. No backend required — runs entirely client-side.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS', 'Mobile-First'],
    metrics: [
      { label: '3', desc: 'Split modes' },
      { label: 'Real-time', desc: 'Balances' },
      { label: 'Zero', desc: 'Signup required' },
    ],
    links: { github: 'https://github.com/Akshayvigram' },
  },
]

const others = [
  {
    id: 'netflix',
    title: 'Netflix Clone',
    subtitle: 'Full-stack streaming UI',
    icon: Monitor,
    color: '#71717a',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'chatbot',
    title: 'AI Chatbot',
    subtitle: 'Gemini-powered conversational AI',
    icon: Bot,
    color: '#3f3f46',
    tech: ['React', 'Gemini API', 'JavaScript'],
  },
  {
    id: 'weather',
    title: 'Weather App',
    subtitle: 'Real-time weather with live API',
    icon: Cloud,
    color: '#52525b',
    tech: ['React', 'REST API', 'Responsive UI'],
  },
  {
    id: 'farm360',
    title: 'Farm 360',
    subtitle: 'Dairy management dashboard',
    icon: BarChart2,
    color: '#a1a1aa',
    tech: ['React', 'Dashboard UI', 'Data Visualization'],
  },
]

function TiltCard({ children, color }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-100, 100], [5, -5]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-100, 100], [-5, 5]), { stiffness: 300, damping: 30 })

  const handleMouse = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      className="relative h-full"
    >
      {children}
    </motion.div>
  )
}

function FeaturedCard({ project, isInView, delay }) {
  const [activeTab, setActiveTab] = useState('problem')
  const Icon = project.icon
  const tabs = [
    { id: 'problem', label: 'Problem' },
    { id: 'approach', label: 'Approach' },
    { id: 'outcome', label: 'Outcome' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.0, delay, ease: EASE_SMOOTH }}
    >
      <TiltCard color={project.color}>
        <div
          className="glass glass-hover rounded-2xl overflow-hidden h-full border"
          style={{ borderColor: `${project.color}25` }}
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.6) 100%)' }}
            />
            <div className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-sm"
              style={{ background: `${project.color}40`, border: `1px solid ${project.color}60` }}>
              <Icon size={18} color="#fff" />
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-sm"
              style={{ background: 'rgba(0,0,0,0.45)', border: `1px solid ${project.color}50` }}>
              <Zap size={10} style={{ color: project.color }} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white">Featured</span>
            </div>
          </div>

          <div className="p-6 flex flex-col gap-5">
            <div>
              <h3 className="font-display font-bold text-2xl text-fg">{project.title}</h3>
              <p className="text-fg-60 text-sm mt-0.5">{project.subtitle}</p>
              <p className="text-xs font-medium mt-2" style={{ color: project.color }}>{project.tagline}</p>
            </div>

            <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--fg-05)' }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-all duration-200"
                  style={{
                    background: activeTab === tab.id ? `${project.color}20` : 'transparent',
                    color: activeTab === tab.id ? project.color : 'var(--fg-40)',
                    border: activeTab === tab.id ? `1px solid ${project.color}30` : '1px solid transparent',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-fg-60 text-sm leading-relaxed min-h-[80px]"
            >
              {project[activeTab]}
            </motion.div>

            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map(m => (
                <div key={m.label} className="text-center p-3 rounded-xl" style={{ background: 'var(--fg-05)' }}>
                  <p className="font-display font-bold text-lg" style={{ color: project.color }}>{m.label}</p>
                  <p className="text-fg-35 text-[10px] mt-0.5">{m.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-full font-medium border border-fg-10"
                  style={{ background: 'var(--fg-05)', color: 'var(--fg-60)' }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3 pt-2 border-t border-fg-5">
              <motion.a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full text-fg-60 hover:text-fg transition-all duration-300 border border-fg-10"
                style={{ background: 'var(--fg-05)' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Github size={12} /> GitHub
              </motion.a>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}

function OtherCard({ project, isInView, delay }) {
  const Icon = project.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: EASE_SMOOTH }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="glass glass-hover rounded-2xl p-5 flex flex-col gap-4 border"
      style={{ borderColor: `${project.color}20` }}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${project.color}20` }}>
          <Icon size={18} style={{ color: project.color }} />
        </div>
        <div>
          <h4 className="font-display font-semibold text-fg text-sm">{project.title}</h4>
          <p className="text-fg-40 text-xs">{project.subtitle}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map(t => (
          <span
            key={t}
            className="text-[10px] px-2 py-0.5 rounded-full"
            style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}25` }}
          >
            {t}
          </span>
        ))}
      </div>
      <a
        href="https://github.com/Akshayvigram"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-xs text-fg-30 hover:text-fg-60 transition-colors mt-auto"
      >
        <Github size={11} /> View on GitHub
      </a>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--fg-20)] to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE_SMOOTH }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-fg" />
          <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Projects</span>
        </motion.div>

        <div className="overflow-hidden mb-4">
          <motion.h2
            initial={{ y: '110%' }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 1.15, delay: 0.15, ease: EASE_SMOOTH }}
            className="font-display font-bold text-4xl md:text-5xl text-fg leading-tight"
          >
            Products I've
            <br />
            <span className="gradient-text">Shipped</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.35, ease: EASE_SMOOTH }}
          className="text-fg-40 text-base mb-16 max-w-xl"
        >
          Not just assignments — real problems, real solutions, shipped for actual users.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {featured.map((project, i) => (
            <FeaturedCard
              key={project.id}
              project={project}
              isInView={isInView}
              delay={0.45 + i * 0.2}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0, ease: EASE_SMOOTH }}
          className="mb-6"
        >
          <p className="text-fg-30 text-xs uppercase tracking-widest">More Projects</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {others.map((project, i) => (
            <OtherCard
              key={project.id}
              project={project}
              isInView={isInView}
              delay={1.15 + i * 0.15}
            />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.9, ease: EASE_SMOOTH }}
          className="text-center text-fg-25 text-sm mt-10"
        >
          More on{' '}
          <a href="https://github.com/Akshayvigram" target="_blank" rel="noopener noreferrer"
            className="text-fg-50 hover:text-fg transition-colors">
            github.com/Akshayvigram →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
