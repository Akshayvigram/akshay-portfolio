import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Linkedin, Github, Mail } from 'lucide-react'
import { EASE_SMOOTH } from '../lib/motion'

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/shri-akshay-vigram-p-k' },
  { icon: Github,   href: 'https://github.com/Akshayvigram' },
  { icon: Mail,     href: 'mailto:shriakshayvigram@gmail.com' },
]

export default function ClosingCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="closing-cta" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--fg-20)] to-transparent" />
      <div className="absolute inset-0 dot-bg opacity-20 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_SMOOTH }}
          className="flex items-center gap-3 glass rounded-full px-4 py-2 border border-fg-15"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-fg animate-ping opacity-40" />
            <span className="relative w-2 h-2 rounded-full bg-fg" />
          </span>
          <span className="text-sm">
            <span className="text-fg font-semibold">Available</span>
            <span className="text-fg-40"> · Open to internship, full-time &amp; freelance roles</span>
          </span>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '110%' }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 1.15, delay: 0.15, ease: EASE_SMOOTH }}
            className="font-display font-bold text-4xl md:text-6xl text-fg leading-tight"
          >
            Ready When
            <br />
            You Are.
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.4, ease: EASE_SMOOTH }}
          className="text-fg-50 text-base md:text-lg max-w-lg"
        >
          Whether you're a recruiter, a client, or a founder with a vision —
          I'm open to conversations that matter.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.6, ease: EASE_SMOOTH }}
          className="flex flex-wrap justify-center gap-3"
        >
          <Link
            to="/contact"
            className="px-8 py-3.5 font-display font-semibold text-sm inline-flex items-center bg-fg text-bg hover:opacity-80 transition-opacity duration-250"
          >
            Get In Touch
          </Link>
          <a
            href="/resume.pdf"
            download="Akshay_Vigram_Resume.pdf"
            className="px-8 py-3.5 font-display font-semibold text-sm border border-fg-20 text-fg-70 hover:border-fg hover:text-fg transition-colors duration-250 inline-flex items-center"
          >
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.85, ease: EASE_SMOOTH }}
          className="flex items-center gap-4 pt-2"
        >
          {socials.map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-fg-40 hover:text-fg transition-colors"
            >
              <Icon size={14} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
