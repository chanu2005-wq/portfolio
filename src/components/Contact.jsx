import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Code2, Send, AlertCircle, CheckCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personal } from '../data/personal'

function ContactInfo() {
  const items = [
    {
      icon: Mail,
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      color: '#6366f1',
    },
    {
      icon: LinkedinIcon,
      label: 'LinkedIn',
      value: 'chanukya-chandra-chilukuri',
      href: personal.links.linkedin,
      color: '#818cf8',
    },
    {
      icon: GithubIcon,
      label: 'GitHub',
      value: 'chanu2005-wq',
      href: personal.links.github,
      color: '#94a3b8',
    },
    {
      icon: Code2,
      label: 'LeetCode',
      value: 'chanu397',
      href: personal.links.leetcode,
      color: '#f59e0b',
    },
  ]

  return (
    <div className="space-y-3">
      {items.map(item => {
        const Icon = item.icon
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.label !== 'Email' ? '_blank' : undefined}
            rel={item.label !== 'Email' ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-4 p-4 rounded-xl border border-[rgba(99,102,241,0.12)] bg-[#0a1628] hover:border-[rgba(99,102,241,0.3)] hover:bg-[rgba(99,102,241,0.04)] transition-all group"
            aria-label={`${item.label}: ${item.value}`}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-105"
              style={{ backgroundColor: `${item.color}12`, border: `1px solid ${item.color}25` }}
            >
              <Icon size={18} style={{ color: item.color }} />
            </div>
            <div>
              <p className="text-[#64748b] text-xs mb-0.5">{item.label}</p>
              <p className="text-white text-sm font-medium group-hover:text-[#818cf8] transition-colors">{item.value}</p>
            </div>
          </a>
        )
      })}
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) {
      errs.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address'
    }
    if (!form.message.trim()) errs.message = 'Message is required'
    else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    // Frontend-only — no backend configured
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl border border-[rgba(16,185,129,0.25)] bg-[rgba(16,185,129,0.05)]"
      >
        <CheckCircle size={40} className="text-[#10b981] mb-4" />
        <h3 className="text-white font-bold text-lg mb-2">Message Ready!</h3>
        <p className="text-[#64748b] text-sm max-w-xs">
          Your message has been noted. Please send it directly to{' '}
          <a href={`mailto:${personal.email}`} className="text-[#818cf8] hover:underline">
            {personal.email}
          </a>{' '}
          — no email backend is configured yet.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
          className="mt-5 text-xs text-[#64748b] hover:text-white transition-colors underline underline-offset-2"
        >
          Send another message
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-label="Contact form">
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-xs font-medium text-[#64748b] mb-1.5">
          Name <span aria-hidden="true" className="text-[#6366f1]">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl border bg-[#020817] text-white text-sm placeholder-[#334155] outline-none transition-all duration-200 focus:ring-2 focus:ring-[rgba(99,102,241,0.4)] ${
            errors.name
              ? 'border-red-500/50 bg-red-500/5'
              : 'border-[rgba(99,102,241,0.15)] focus:border-[rgba(99,102,241,0.5)]'
          }`}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
            <AlertCircle size={12} />
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-xs font-medium text-[#64748b] mb-1.5">
          Email <span aria-hidden="true" className="text-[#6366f1]">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl border bg-[#020817] text-white text-sm placeholder-[#334155] outline-none transition-all duration-200 focus:ring-2 focus:ring-[rgba(99,102,241,0.4)] ${
            errors.email
              ? 'border-red-500/50 bg-red-500/5'
              : 'border-[rgba(99,102,241,0.15)] focus:border-[rgba(99,102,241,0.5)]'
          }`}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
            <AlertCircle size={12} />
            {errors.email}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-xs font-medium text-[#64748b] mb-1.5">
          Message <span aria-hidden="true" className="text-[#6366f1]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project or opportunity..."
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl border bg-[#020817] text-white text-sm placeholder-[#334155] outline-none transition-all duration-200 focus:ring-2 focus:ring-[rgba(99,102,241,0.4)] resize-none ${
            errors.message
              ? 'border-red-500/50 bg-red-500/5'
              : 'border-[rgba(99,102,241,0.15)] focus:border-[rgba(99,102,241,0.5)]'
          }`}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
            <AlertCircle size={12} />
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        id="contact-submit"
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#6366f1] hover:bg-[#5457d9] text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[rgba(99,102,241,0.25)] group cursor-pointer"
      >
        Send Message
        <Send size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>

      <p className="text-center text-xs text-[#475569]">
        No backend configured yet — email directly at{' '}
        <a href={`mailto:${personal.email}`} className="text-[#818cf8] hover:underline">
          {personal.email}
        </a>
      </p>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#0a1628]/40" aria-label="Contact section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-2">// contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Let&apos;s Build Something</h2>
          <h2 className="text-3xl sm:text-4xl font-bold text-gradient-accent">Meaningful.</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#6366f1] to-transparent" />
          <p className="mt-4 text-[#64748b] text-sm max-w-md">
            Open to full-time roles, internships, collaborations, and interesting engineering discussions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ContactInfo />
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-[rgba(99,102,241,0.15)] bg-[#0a1628] p-6 sm:p-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
