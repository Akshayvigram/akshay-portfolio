import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Github } from 'lucide-react'
import { featured } from './Projects'
import { EASE_SMOOTH } from '../lib/motion'

export default function ProjectsPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects-preview" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--fg-20)] to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE_SMOOTH }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-fg" />
          <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Featured Work</span>
        </motion.div>

        <div className="overflow-hidden mb-16">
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

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.18, ease: EASE_SMOOTH }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass glass-hover rounded-2xl overflow-hidden border border-fg-15 flex flex-col"
              >
                {/* Container matches the screenshot's real aspect ratio, so
                    object-contain shows the whole image — nothing cropped. */}
                <div className="relative overflow-hidden bg-fg-05" style={{ aspectRatio: project.imageRatio }}>
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.45) 100%)' }}
                  />
                  <div className="absolute bottom-3 left-4 w-9 h-9 rounded-xl flex items-center justify-center backdrop-blur-sm"
                    style={{ background: `${project.color}40`, border: `1px solid ${project.color}60` }}>
                    <Icon size={16} color="#fff" />
                  </div>
                </div>
                <div className="p-7 pt-5 flex flex-col gap-4 flex-1">
                  <div>
                    <h3 className="font-display font-bold text-fg text-lg">{project.title}</h3>
                    <p className="text-fg-40 text-xs">{project.subtitle}</p>
                  </div>
                  <p className="text-fg-55 text-sm leading-relaxed">{project.tagline}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {project.tech.slice(0, 4).map(t => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded-full border border-fg-15 text-fg-50">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.85, ease: EASE_SMOOTH }}
          className="mt-8 flex items-center justify-between flex-wrap gap-4"
        >
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-60 hover:text-fg transition-colors group">
            View all projects
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <a
            href="https://github.com/Akshayvigram"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-fg-40 hover:text-fg-60 transition-colors"
          >
            <Github size={14} /> github.com/Akshayvigram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
