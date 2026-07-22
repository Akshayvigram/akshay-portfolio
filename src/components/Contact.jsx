import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Linkedin, Github, Download, Phone, MapPin, ArrowRight, Send } from 'lucide-react'
import { EASE_SMOOTH } from '../lib/motion'

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'shriakshayvigram@gmail.com',
    href: 'mailto:shriakshayvigram@gmail.com',
    color: '#3f3f46',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/shri-akshay-vigram-p-k',
    href: 'https://www.linkedin.com/in/shri-akshay-vigram-p-k',
    color: '#52525b',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Akshayvigram',
    href: 'https://github.com/Akshayvigram',
    color: '#71717a',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91-7826969949',
    href: 'tel:+917826969949',
    color: '#a1a1aa',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('shriakshayvigram@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" ref={ref} className="relative py-28 pb-16 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--fg-20)] to-transparent" />

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, var(--fg-40) 0%, var(--fg-10) 50%, transparent 100%)', filter: 'blur(80px)' }} />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE_SMOOTH }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-fg" />
          <span className="text-fg-60 text-sm font-medium tracking-widest uppercase">Contact</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE_SMOOTH }}
          className="mb-16 max-w-3xl"
        >
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '110%' }}
              animate={isInView ? { y: 0 } : {}}
              transition={{ duration: 1.15, delay: 0.2, ease: EASE_SMOOTH }}
              className="font-display font-bold text-4xl md:text-6xl text-fg leading-tight mb-6"
            >
              Let's Build
              <br />
              <span className="gradient-text">Something Remarkable</span>
              <br />
              <span className="text-fg-80">Together.</span>
            </motion.h2>
          </div>
          <p className="text-fg-40 text-lg leading-relaxed">
            Whether you're a recruiter, a client, or a founder with a vision —
            I'm open to conversations that matter. Reach out directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.4, ease: EASE_SMOOTH }}
            className="space-y-3"
          >
            {contacts.map((c, i) => {
              const Icon = c.icon
              return (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.55 + i * 0.15, ease: EASE_SMOOTH }}
                  className="group flex items-center gap-4 p-4 rounded-xl glass glass-hover border border-fg-5"
                  whileHover={{ x: 6 }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${c.color}18`, border: `1px solid ${c.color}25` }}>
                    <Icon size={16} style={{ color: c.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-fg-35 text-xs uppercase tracking-wider">{c.label}</p>
                    <p className="text-fg-80 text-sm font-medium truncate group-hover:text-fg transition-colors">{c.value}</p>
                  </div>
                  <ArrowRight size={14} className="text-fg-25 group-hover:text-fg-60 transition-colors shrink-0" />
                </motion.a>
              )
            })}

            <div className="flex items-center gap-3 px-4 py-3">
              <MapPin size={14} className="text-fg-25" />
              <span className="text-fg-30 text-sm">Bhavani, Tamil Nadu — Open to remote &amp; relocation</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.55, ease: EASE_SMOOTH }}
            className="flex flex-col gap-5"
          >
            <motion.a
              href="/resume.pdf"
              download="Akshay_Vigram_Resume.pdf"
              className="group relative rounded-2xl overflow-hidden p-8 text-center flex flex-col items-center gap-4 bg-fg hover:opacity-85 transition-opacity duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-bg/15 flex items-center justify-center mx-auto mb-4">
                  <Download size={24} className="text-bg" />
                </div>
                <p className="font-display font-bold text-bg text-xl">Download Resume</p>
                <p className="text-bg/70 text-sm mt-1">PDF · Updated Jun 2026</p>
              </div>
            </motion.a>

            <motion.button
              onClick={copyEmail}
              className="relative rounded-xl glass glass-hover border border-fg-15 p-5 flex items-center gap-4 text-left"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-10 h-10 rounded-xl bg-fg-10 flex items-center justify-center shrink-0">
                <Send size={16} className="text-fg-70" />
              </div>
              <div className="flex-1">
                <p className="text-fg-60 text-xs">Quick copy</p>
                <p className="text-fg-80 text-sm font-medium">shriakshayvigram@gmail.com</p>
              </div>
              <motion.span
                key={copied ? 'copied' : 'copy'}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ background: copied ? 'var(--fg)' : 'var(--fg-10)', color: copied ? 'var(--bg)' : 'var(--fg-70)' }}
              >
                {copied ? '✓ Copied!' : 'Copy'}
              </motion.span>
            </motion.button>

            <div className="glass rounded-xl p-4 flex items-center gap-3 border border-fg-5">
              <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-fg" />
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-fg animate-ping opacity-40" />
              </div>
              <p className="text-sm">
                <span className="text-fg font-semibold">Available</span>
                <span className="text-fg-40"> · Open to internship, full-time &amp; freelance roles</span>
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.5, ease: EASE_SMOOTH }}
          className="pt-10 border-t border-fg-5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-fg-25 text-sm">
            © 2026 Shri Akshay Vigram P K · Built with React + Vite + Framer Motion
          </div>
          <div className="flex items-center gap-4">
            {[
              { icon: Linkedin, href: 'https://www.linkedin.com/in/shri-akshay-vigram-p-k' },
              { icon: Github, href: 'https://github.com/Akshayvigram' },
              { icon: Mail, href: 'mailto:shriakshayvigram@gmail.com' },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="w-8 h-8 rounded-full glass flex items-center justify-center text-fg-30 hover:text-fg transition-colors"
                whileHover={{ scale: 1.2, y: -2 }}
              >
                <Icon size={13} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
